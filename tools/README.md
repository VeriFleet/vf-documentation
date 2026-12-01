# Doku-Werkzeuge

Reproduzierbare Erzeugung der Screenshots für die Dokumentation. Ziel: bei jedem
UI-Redesign identisch benannte Screenshots neu schießen, statt sie von Hand zu klicken.

**Wichtig (DSGVO):** Screenshots entstehen ausschließlich aus einem lokal laufenden
AdminPanel mit **synthetischen Demo-Daten** — niemals aus Produktion oder mit echten
Personendaten. Die Seeds unten legen genau solche Fake-Daten an.

## Ablauf (lokal)

### 1. MySQL + AdminPanel lokal starten

```bash
# MySQL mit den Dev-Credentials (server=localhost;uid=verifleet;pwd=verifleet;database=verifleet)
docker run -d --name verifleet-local-mysql \
  -e MYSQL_ROOT_PASSWORD=rootpw -e MYSQL_DATABASE=verifleet \
  -e MYSQL_USER=verifleet -e MYSQL_PASSWORD=verifleet -p 3306:3306 mysql:8

# AdminPanel (net9!) starten — migriert automatisch und legt den Seed-Admin an
cd <verifleet-repo>/AdminPanel
ASPNETCORE_ENVIRONMENT=Development dotnet run
```

> Braucht die **.NET-9-Runtime**. Ist nur .NET 10 installiert, die App aber net9.0,
> bleibt die Seite leer (`blazor.server.js` 404). Dann ASP.NET Core 9 nachinstallieren:
> `curl -sSL https://dot.net/v1/dotnet-install.sh | bash -s -- --channel 9.0 --runtime aspnetcore --install-dir ~/.dotnet9`
> und `~/.dotnet9/dotnet AdminPanel/bin/Debug/net9.0/AdminPanel.dll` ausführen.

Beim ersten Start legt `Data/Utils/DataInitializer.cs` einen Seed-Admin (GeneralAdmin) und zwei Firmen an.
Der Seed-Admin trägt den Namen einer echten Person. **Vor jeder Aufnahme umbenennen**, sonst steht der Name
oben rechts in jedem Bild und in Mail-Vorschauen:

```sql
UPDATE Users SET FirstName='Test', LastName='Admin', EmailAddress='test.admin@example.test', LicenseNumber=NULL
 WHERE UserRoles LIKE '%GeneralAdmin%';
UPDATE Companies SET Name='Muster Holding GmbH' WHERE ParentId IS NULL;
```

Anmeldung danach mit `test.admin@example.test` und dem Passwort aus `DataInitializer.cs`. Die Skripte unten
erwarten genau diese Adresse.

### 2. Demo-Daten einspielen

```bash
# Zusätzliche Mandanten (FleetHub/BAMAKA) mit eigener Doku-Variante:
docker exec -i verifleet-local-mysql mysql -u verifleet -pverifleet verifleet < demo-data/demo-tenants.sql

# Synthetische Fahrer + Checks (verteilte Zustände) in die Admin-Firma:
python3 demo-data/gen_drivers.py > /tmp/drivers.sql
docker exec -i verifleet-local-mysql mysql -u verifleet -pverifleet verifleet < /tmp/drivers.sql
# Fahrer der Admin-Firma zuordnen, falls sie in einer Tochterfirma gelandet sind:
#   UPDATE Users SET CompanyId='<admin-company-id>' WHERE UserRoles='[]';
```

Alle Namen/Führerscheinnummern sind zufällig generiert und fiktiv (`@fahrer-demo.example`).

### 3. Screenshots erzeugen

```bash
cd screenshots
npm install
npx playwright install chromium
EMAIL=test.admin@example.test PW='<Passwort>' LANGS=de,en OUT=./out node shoot.mjs
```

Ergebnis: `out/<lang>/<bereich>.png` für alle Bereiche in de + en. Die Anmeldung läuft über das
Login-Formular; Tokens aus `POST /api/auth` nimmt die Oberfläche nicht an. Sprache über das
`.AspNetCore.Culture`-Cookie.

Env-Variablen: `BASE` (Default `http://localhost:5001`), `EMAIL` und `PW` (Pflicht), `LANGS`, `OUT`,
`ONLY` (einzelne Route testen).

### Hinweis: Image für den Testserver bauen

Der Testserver ist **x86_64** — beim Build auf Apple Silicon zwingend die Plattform setzen,
sonst landet ein arm64-Image auf dem Server (`exec format error`, Restart-Loop):

```bash
docker build --platform linux/amd64 -t verifleet-docs:test .
docker save verifleet-docs:test | ssh hetzner-verifleet-test 'docker load'
```

### 4. In die Doku übernehmen

Die passenden Bilder nach `docs/<Bereich>/images/` kopieren und in den Markdown-Seiten
referenzieren. Die Hilfebilder sind 1700 Pixel breit: `sips --resampleWidth 1700 <bild>.png`.

### 5. Nachkontrolle (Musterfälle)

Die Detailansicht der Nachkontrolle braucht echte Prüfergebnisse der KI. Der Prüfdienst ist lokal nicht
erreichbar, deshalb kommen zwei Musterkontrollen vom Testsystem: die fiktive „Erika Mustermann“ in
„TEST GmbH“ mit den gemeinfreien Musterbildern des BMI (Wikimedia Commons, `DE_Licence_2013_Front/Back.jpg`),
einmal mit und einmal ohne Führerscheinnummer in den Stammdaten. Angelegt wurden sie am 23. und 24.11.2026
(siehe `docs/release.md` im verifleet-Repo). Das Testsystem löscht die Bilder nach 14 Tagen; danach müssen die
Musterfälle dort neu verarbeitet werden.

Nur die Zeilen dieser beiden Kontrollen übernehmen, nie einen Dump:

```bash
U="'9625e970-0d3f-4de4-8f34-c1f3316760aa','6e6dd580-b8bc-44f6-8372-dcbf545ecd23'"
C="'6cc1ed39-1191-4845-b968-133fb72b0e66','2d09136d-3d9a-4139-9c8c-a46623fee190'"
D="'fa65ecb0-1684-482b-87e3-85335bcee2eb','ba616ad7-0242-47fa-ad8a-4f570d091b3d'"
# Export auf dem Testserver: Users, CheckDetails, Checks, CheckCriterionResults, RegulaCheckFactors, ClassInfo
# jeweils mit mariadb-dump --no-create-info --complete-insert --hex-blob --where=... (Ids oben)
# Danach in der Ausgabe die Firmen-Id von „TEST GmbH“ (71068ce1-…) durch die lokale ersetzen und einspielen,
# dann demo-data/nachkontrolle-setup.sql (Abnahmeschwelle 85 %, Mail-Vorlagen de/en).
```

AdminPanel mit neutralem Markennamen und ohne Versand starten (sonst unterschreibt die Mail-Vorschau mit
„VeriFleet Local“):

```bash
ASPNETCORE_ENVIRONMENT=Development Outbound__Enabled=false DefaultMailBranding__NameOfSoftware=VeriFleet \
  ~/.dotnet9/dotnet bin/Debug/net9.0/AdminPanel.dll
```

Aufnahme, de + en direkt nach `docs/Checks/images/`:

```bash
cd screenshots
EMAIL=test.admin@example.test PW='<Passwort>' STEP=main,first node shoot-nachkontrolle.mjs
# Fall „Führerscheinnummer weicht ab“: Stammdaten-Nummer kurz ändern, aufnehmen, zurücksetzen
#   UPDATE Users SET LicenseNumber='B072RRE2155' WHERE EmailAddress='erika.mustermann@example.test';
EMAIL=test.admin@example.test PW='<Passwort>' STEP=differs node shoot-nachkontrolle.mjs
#   UPDATE Users SET LicenseNumber='B072RRE2I55' WHERE EmailAddress='erika.mustermann@example.test';
sips --resampleWidth 1700 ../../docs/Checks/images/nachkontrolle-*.png
```

Das Skript wählt Vorlagen und schreibt eine Nachricht an den Fahrer, entscheidet aber nie.

### 6. Firma bearbeiten › Plattform (Prüfkriterien)

Braucht die Musterfälle aus Abschnitt 5, damit die Vorschau Kontrollen zum Nachrechnen hat. Das Skript wechselt zur
Tochterfirma „TEST GmbH“, nimmt den Reiter auf, stellt Abnahmeschwelle und Kriterien auf „Eigener Wert“ und berechnet die
Vorschau. Gespeichert wird nichts.

```bash
cd screenshots
EMAIL=test.admin@example.test PW='<Passwort>' node shoot-company-platform.mjs
sips --resampleWidth 1296 ../../docs/Companies/images/company-edit-platform*.png ../../docs/Companies/images/company-edit-criteria*.png
```
