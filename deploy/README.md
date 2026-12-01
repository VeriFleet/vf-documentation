# Doku-Deployment — Server-Setup

Die Dokumentation läuft als eigener Container `docs` im bestehenden Compose-Stack
`/root/server_hosting_stack` auf dem Prod-Server. Sie ist **nicht** von außen
erreichbar — nur der `backend`-Container (AdminPanel) erreicht sie über das
interne Docker-Netz und reicht Requests nach Session-Prüfung unter `/hilfe` durch.

Deploy-Weg (seit 2026-12-01, #6): GitHub Actions baut bei Push auf `main` nur das Image
`ghcr.io/verifleet/verifleet-docs:<sha>` (`.github/workflows/build-docs.yml`). Nach Prod kommt es
ausschließlich über eine Anfrage `kind: deploy` an `server-access`, die Jörg per Knopf im Slack-Kanal
`#verifleet` freigibt, genau wie das Backend (VeriFleet/verifleet `docs/10-deploy.md` 8.4). In GitHub
liegt kein Schlüssel und keine Serveradresse. Rollback = derselbe Aufruf mit dem vorherigen SHA.

---

## Einmaliges Setup auf dem Server

### 1. Compose um den `docs`-Service erweitern

In `/root/server_hosting_stack/docker-compose.yml`:

```yaml
  docs:
    image: ghcr.io/verifleet/verifleet-docs:${DOCS_IMAGE_TAG:-<sha>}   # Prod: fester SHA, gesetzt von prod-deploy-docs.sh
    networks:
      - backend          # NUR internes Netz — keine Ports, kein NPM
    restart: unless-stopped
```

Kein `ports:`-Block. Der Container ist damit ausschließlich für andere Container
im `backend`-Netz erreichbar, adressierbar unter dem Hostnamen `docs`.

### 2. GHCR-Pull-Zugriff (Image ist privat!)

> **Heute:** Die Anmeldung stellt `/root/server_hosting_stack/ghcr-login.sh` bei jedem Deploy neu her
> (Token in `/root/.ghcr-token`, nur `read:packages`; VeriFleet/verifleet `docs/10-deploy.md` 6.2).
> `deploy/prod-deploy-docs.sh` ruft es auf und meldet sich danach wieder ab. Der folgende Weg mit
> dauerhafter Anmeldung ist überholt.

Das Image ist **privat** (es enthält später die Screenshots aus dem System).
Der Server braucht dauerhaften Read-Zugriff. Einmalig mit einem GitHub-PAT
(nur `read:packages`):

```bash
echo "<PAT_READ_PACKAGES>" | docker login ghcr.io -u <github-user> --password-stdin
```

Das legt `~/.docker/config.json` an; `docker compose pull docs` funktioniert
danach dauerhaft.

### 3. Erster Start

```bash
cd /root/server_hosting_stack
docker compose pull docs
docker compose up -d docs
docker compose exec docs wget -qO- http://127.0.0.1/_health   # -> ok
```

---

## Ausliefern über `server-access` (Vorlage)

Voraussetzung: Der Stand liegt auf `main`, und `build-docs.yml` ist für genau diesen Commit grün.
`<sha>` ist der volle Commit-SHA, den vorherigen zeigt `DOCS_IMAGE_TAG` in `.env` auf Prod (eine
Lese-Anfrage, `kind: read`, läuft ohne Freigabe).

1. `cp deploy/prod-deploy-docs.sh /var/lib/server-access/requests/<id>-prod-deploy-docs.sh` — die
   Prüfsumme der Freigabe deckt den Dateiinhalt ab; danach die Datei nicht mehr ändern.
2. Anfrage `/var/lib/server-access/requests/<id>.json`, dann `server-access` kurz benachrichtigen:

```json
{
  "id": "<id>",
  "session": "<session>",
  "target": "verifleet-prod-hetzner",
  "kind": "deploy",
  "purpose": "Hilfe auf <sha> (main, build-docs.yml grün). Für Kunden: <ein Satz>.",
  "commands": ["ssh verifleet-prod-hetzner \"DOCS_SHA=<sha> bash -s\" < /var/lib/server-access/requests/<id>-prod-deploy-docs.sh"],
  "rollback": "ssh verifleet-prod-hetzner \"DOCS_SHA=<vorheriger-sha> bash -s\" < /var/lib/server-access/requests/<id>-prod-deploy-docs.sh",
  "risk": "gering: nur der docs-Container startet neu (Sekunden); bei rotem /_health automatisch zurück.",
  "expected_output": "'vorher: …', 'laufend: ghcr.io/verifleet/verifleet-docs:<sha>', '==> docs deployed, /_health ok', Exit 0",
  "status": "open"
}
```

Das Skript prüft, dass die Compose-Datei den Tag aus `DOCS_IMAGE_TAG` nimmt, meldet sich an, zieht
das Image, setzt `DOCS_IMAGE_TAG` in `.env`, startet nur `docs` neu und prüft `/_health`. Ist der rot,
setzt es den vorherigen Tag zurück und endet mit Exit 1. Backend, Datenbank und Versand berührt es nicht.

## Rollback

Derselbe Aufruf mit dem vorherigen SHA (das Skript gibt ihn als `vorher:` aus), wieder als Anfrage
`kind: deploy`.

---

## Netz-/Erreichbarkeits-Check

```bash
# aus dem backend-Container muss docs erreichbar sein:
docker compose exec backend wget -qO- http://docs/verifleet/ | head

# von außen darf docs NICHT erreichbar sein (kein Port gemappt):
curl -s -o /dev/null -w '%{http_code}\n' http://49.13.45.139:80/verifleet/   # -> nicht die Doku
```
