# Änderungsprotokoll — vf-documentation

> Liegt bewusst im Repo-Root (nicht unter `docs/`), da `docs/` das MkDocs-Quellverzeichnis
> der veröffentlichten Kunden-Dokumentation ist. Neueste Einträge oben.

2026-12-05 · docs · `feat/223-course-ticks` · Kurs- und FSK-Haken je Fahrer, 12 Monate Laufzeit, UVV-Kurse je Firma (VeriFleet/verifleet#223 E4; de + en).

### 2026-12-30 · docs — Mail-Vorlagen gelten je Kontrollart (de + en)

- **Branch:** `docs/351-mail-template-category`. Zu VeriFleet/verifleet#351: `company-edit-communication` (Katalog nach
  Kontrollart, „Gilt für“, Hinweis bei unpassendem Text, Status „Übernommen von …“) und `FollowUpCheck` (nur Vorlagen der
  geprüften Kontrollart, VeriFleet-Standard). Das Bild `company-edit-communication-catalog` zeigt noch die alte Übersicht.

### 2026-12-01 · docs — Firma bearbeiten: Prüfkriterien statt Score-Schwellen (de + en)

- **Branch:** `docs/5-pruefkriterien`. Schließt #5 (Teil 1: PR #7, Nachkontrolle).
- **Text:** `company-edit-platform`, Abschnitt „Automatische Prüfung“ ersetzt durch „Prüfkriterien der Führerscheinkontrolle“,
  gegen Oberfläche und Code (`Company/Edit.razor`, `CheckDecision`, `AcceptancePreview`) geprüft: Abnahmeschwelle, gewichtete
  Kriterien (Bildmuster, Bildqualität, Texterkennung), Mindestwert je Bildmuster, K.-o.-Kriterien, Vorschau, Speichern.
  Entfallen: „Automatisch abnehmen ab Gesamtwert“, „Zur Ablehnung vorschlagen unter“, sechs Kriterien mit „Berücksichtigen“,
  „Abgelaufener Führerschein setzt den Gesamtwert auf 0“. Die oberste Firma hat jetzt einen Reiter „Plattform“ mit nur den
  Prüfkriterien; `company-edit`, `company-carano-connection` und `company-driver-data` sagten noch, sie habe keinen.
- **Bilder:** `company-edit-platform` neu, `company-edit-criteria` neu (je `*.en.png`), lokal mit „TEST GmbH“ und dem Konto
  „Test Admin“.
- **Werkzeuge:** `tools/screenshots/shoot-company-platform.mjs` neu, Ablauf in `tools/README.md` (Abschnitt 6).

### 2026-12-02 · security — Alte Deploy-Secrets geprüft: im Repo nichts zu löschen (#6)

- Freigabe Jörg (Slack #verifleet, 09:16). Repo und Environment `github-pages` haben 0 Secrets und 0 Variablen, `DOCS_DEPLOY_*`
  und `ENABLE_DOCS_DEPLOY` existieren dort nicht (der alte Deploy-Job lief nie, zuletzt `skipped` am 30.09.). Org-Ebene ohne Org-Admin nicht einsehbar.

### 2026-12-01 · deploy — Prod-Hilfe auf `0610cdf` über server-access (#6)

- Anfrage `vf-prod-docs-2026-12-01` mit Jörgs Knopf, ausgeführt 21:30 Berlin mit `deploy/prod-deploy-docs.sh`: `docs` von `d03cdc5` auf
  `0610cdf`, `/_health` ok, nur der `docs`-Container neu gestartet. Rollback: dasselbe Skript mit `DOCS_SHA=d03cdc5c34074b8531bb48bbd6af0022d93c6ed8`.

### 2026-12-01 · infra — Hilfe-Deploy nur noch über `server-access` mit Freigabe-Knopf (#6)

- **Branch:** `chore/6-docs-deploy-via-server-access`. `deploy-docs.yml` wird zu `build-docs.yml`: baut und pusht nur
  `verifleet-docs:<sha>`, kein Deploy-Job, kein floatender `:main`-Tag mehr. Neu `deploy/prod-deploy-docs.sh` (Tag setzen,
  nur `docs` neu starten, `/_health`, automatisch zurück bei Rot); `deploy/deploy-docs.sh` (Forced Command) entfernt.
  Vorlage für die Anfrage in `deploy/README.md`.
- **Befund Prod (Lese-Anfrage 2026-12-01):** Der Forced-Command-Deploy war auf dem Server nie eingerichtet (kein
  `/root/deploy-docs.sh`, kein Schlüssel in `authorized_keys`); `docs` läuft seit 30.09. auf `d03cdc5`, gepinnt über
  `DOCS_IMAGE_TAG`.
- **Danach:** eigene Anfrage `kind: admin` an `server-access`: Secrets `DOCS_DEPLOY_*` und Variable `ENABLE_DOCS_DEPLOY`
  in GitHub löschen.

### 2026-11-25 · docs — Nachkontrolle: Hilfe für die neue Ansicht (de + en), Werkzeuge ohne echte Namen

- **Branch:** `docs/5-nachkontrolle`. Gehört zu #5 (VeriFleet-Release v2026.11.24).
- **Text:** `FollowUpCheck` neu geschrieben, Aussage für Aussage gegen Oberfläche und Code geprüft: Kopfbereich, Grund der
  Nachkontrolle, geprüfte Stellen und Bildmuster, Registerkarten „Prüfergebnis“ (Gesamtwert, Abnahmeschwelle, Kriterien mit
  Rollen K.-o./gewichtet/Hinweis) und „Zusätzliche Daten / Klassen“, Entscheidung (Führerscheinnummer in drei Fällen,
  Mail-Vorlage, Nachricht an den Fahrer, interne Notiz, Folgen von Annehmen/Ablehnen), schreibgeschützte Ansicht entschiedener
  Kontrollen. Vorher beschrieb die Seite den alten Dialog („Kontrolle freigeben/abbrechen“, Pflichtbegründung mit 10 Zeichen,
  „erste/zweite Aufnahme“). Der Hinweis zu doppelten Nachkontrollen war zu weit gefasst: Fälle wegen Echtheit oder
  Sicherheitsmerkmal schließt das System nicht. `FollowUpCheckList`: Spalte „Grund“, „geringes Risiko“ und der Schalter
  „Geringes Risiko zuerst“; erfundene Beispieltabelle entfernt.
- **Bilder:** neu `nachkontrolle-dialog`, `-bildmuster`, `-pruefergebnis`, `-daten-klassen`, `-entscheidung`,
  `-fs-abweichend`, `-fs-erste-kontrolle`; `nachkontrolle-queue` neu aufgenommen; jeweils `*.en.png`. Aufgenommen lokal mit den
  Musterfällen „Erika Mustermann“ (amtliches Muster) und dem Konto „Test Admin“.
- **Werkzeuge:** `tools/screenshots/shoot-nachkontrolle.mjs` neu. `shoot.mjs` meldet sich über das Login-Formular an (Tokens
  aus `POST /api/auth` nimmt die Oberfläche nicht an) und hat keine Zugangsdaten mehr als Vorgabe. Der Name des Seed-Admins
  steht nirgends mehr; `tools/README.md` beschreibt, wie er vor Aufnahmen umbenannt wird. `demo-tenants.sql` und
  `gen_drivers.py` beziehen sich auf `test.admin@example.test`. Neu: `tools/demo-data/nachkontrolle-setup.sql`.

### 2026-11-03 · docs — `images/verifyfleethub.jpg` gelöscht

- **Branch:** `dev`. Gehört zu VeriFleet #180. Unreferenziertes Fleet-Hub-Mockup mit alter Oberfläche.

### 2026-11-03 · docs — Hilfebilder der übrigen Bereiche neu aufgenommen (de + en)

- **Branch:** `docs/162-company-edit-tabs` (PR #3), dann `dev`. Gehört zu VeriFleet #180.
- **Ersetzt:** Start-Dashboard, `getting-started` (Dashboard mit neun Markierungen, Listenansichten, vier Bilder „Fahrer anlegen“), `Users` (Liste, Anlegen, Bearbeiten), `Admin` (Rechnungen, Einstellungen, Mail-Anbindung), `Reporting`, `Checks` (Nachkontrolle); alle mit Testdaten, englische Seiten zeigen jetzt `*.en.png`. „Mandant auswählen“ ist ein zugeschnittenes Bild für `company-activate` und `company-carano-connection` (`Mandant-auswaehlen`).
- **Text:** `invoices` (kein Monatsfilter, Vormonat; Abrechnungs-Optionen wie in der Oberfläche), `user-list` (Spalten UVV/FQN), `user-create`/`-edit` (Kontaktkanal, Schlüsselzahl 95, UVV-Kurs), `reporting` (Filter), Dashboard-Beschreibung in `getting-started` (FSK/FQN/UVV), Rolle „Administrator“, Mail-Konto → Kommunikation › Absender der Mails.

### 2026-11-03 · docs — Hilfebilder zu „Firma bearbeiten“ neu aufgenommen (de + en)

- **Branch:** `docs/162-company-edit-tabs` (PR #3), dann `dev`. Gehört zu VeriFleet #180.
- **Ersetzt:** `Firma-sperren`, `gesperrte_Firma_in_Suchansicht`, `1-Firma_anlegen`, `company-create-form` (zeigte eine Fehlerseite), die fünf Bilder von `getting-started`; neu: `company-edit` und je ein bis zwei Bilder für `-master-data`, `-drivers`, `-communication`, `-appearance`, `-platform`, `company-create-interval`; englische Fassungen `*.en.png`. Gelöscht: `company-edit-branding(.en)`, `2-Firma-anlegen-speichern` (nirgends verwendet).
- **Text:** `company-activate` neu geschrieben (Umschalter liegt im Reiter „Stammdaten & Dienste“, nicht „oben links“), `company-create`/`getting-started`: Lage von „Tochterfirma anlegen“ (Kopfzeile unter dem Firmennamen) und Kontroll-Intervall (Reiter „Fahrer & Kontrollen“).

### 2026-11-03 · docs — Hilfebilder Carano-Anbindung neu (de + en)

- **Branch:** `docs/55-carano-leavers`, dann `dev`. Gehört zu VeriFleet #180.
- **Geändert:** `company-carano-connection`: alle sechs Bilder neu aufgenommen (Reiter Plattform, Kopfzeile mit Import-Schaltfläche,
  Import-Dialog, Auswahl, Aktiv/Gesperrt, Kennzeichen „Carano“), englische Bilder `*.en.png`; Lage der Schaltfläche (Kopfzeile unter dem
  Firmennamen) und des Kennzeichens (Dialog „Mandant auswählen“) korrigiert; Hinweis auf die deutschen Dialogtexte in der englischen Oberfläche.

### 2026-11-03 · docs — Firma bearbeiten: Hilfe Aussage für Aussage gegen Oberfläche und Code geprüft (de + en)

- **Branch:** `docs/162-company-edit-tabs` (PR #3), dann `dev`. Gehört zu VeriFleet #176.
- **Geändert:** `company-edit`, `-master-data`, `-drivers`, `-communication`, `-appearance`, `-platform`, die drei Anleitungen,
  `company-carano-connection`, `company-driver-data`, `company-management`, `company-theming`: Beschriftungen wie in der Oberfläche,
  Rechte mit ihren technischen Namen statt erfundener Bezeichnungen, Standardwerte und Grenzen aus dem Code, Absender-Postfach
  (Rückfall, Versandgrenzen, Test-Mail, Verbindung löschen) ausführlich.

### 2026-11-02 · docs — Mail-Anbindung (Microsoft/Google) im Systembereich (de + en)

- **Branch:** `docs/165-system-menu-mail-connection` (PR nach `main`; ein Push auf `main` baut das
  Produktions-Image der Doku). Gehört zu VeriFleet #165.
- **Neu gefasst:** Seite `Admin/mail-oauth` heißt jetzt **„Mail-Anbindung (Microsoft/Google)“** /
  „Mail connection (Microsoft/Google)“: Menüweg System › …, wozu die Anbindung dient, was ohne sie
  nicht geht, Status je Anbieter, App bei Microsoft und Google anlegen, Redirect-URIs. Neue
  Screenshots (de, en). Der Pfad bleibt, die kontextsensitive Hilfe im AdminPanel zeigt weiter hierher.
- **Angepasst:** Abrechnung und Einstellungen nennen den neuen Menüweg **System › …**. Nav-Eintrag
  umbenannt (mit englischer Übersetzung).
- Build aller 3 Mandanten `--strict`-sauber.

### 2026-09-30 · docs — Fahrerdaten & Schnittstelle: Datenquelle je Firma, API-Schlüssel (de + en)

- **Branch:** `docs/driver-data-source-api-keys`, noch nicht auf `main` (ein Push auf `main` baut
  das Produktions-Image der Doku). Gehört zu VeriFleet #91, #92, #89 und #90 (Teil 1); die
  Oberfläche dazu entsteht parallel — Screenshots folgen, sobald sie steht.
- **Neu:** Seite **„Fahrerdaten & Schnittstelle“** / „Driver data & interface“
  (`Companies/company-driver-data`) — Datenquelle der Fahrer (Übernehmen / Manuell / Carano /
  REST-API) mit Vererbung und Bestätigungsdialog, Wirkung jeder Umstellung, Carano-Zugangsdaten
  ohne Passwortanzeige, API-Schlüssel (Übersicht, Erzeugen, technischer API-Benutzer, Widerrufen),
  Übergangsschalter für die Passwort-Anmeldung an der API mit empfohlenem Vorgehen, Nutzung des
  Schlüssels durch die Kunden-IT, Oberfläche ohne API-Sitzungen. In der Navigation unter „Firmen“
  (alle drei Mandanten über `mkdocs.base.yml`), mit englischer Nav-Übersetzung.
- **Angepasst:** Carano-Anbindung (Voraussetzung Datenquelle „Carano“, neuer Abschnittsname,
  Passwortfeld), Firma bearbeiten (Abschnittsliste, Ausnahme von „Speichern“), Firmenverwaltung.
- Build aller 3 Mandanten `--strict`-sauber.

### 2026-08-30 · deploy · fix — Erster Prod-Rollout des Doku-Containers; Healthcheck auf IPv4

- **deploy (Prod `server_hosting_stack`):** Service `docs` mit Image
  `ghcr.io/verifleet/verifleet-docs:270372e…` und internem Netz `docs` in die Compose
  aufgenommen (Backup `docker-compose.yml.bak.20260830-183003`); Backend ans Netz gehängt.
  Hilfe-Panel unter `admin.verifleet.de/hilfe` vom Owner abgenommen.
- **fix (`deploy/deploy-docs.sh`, `deploy/README.md`):** Healthcheck ruft `127.0.0.1` statt
  `localhost` auf — nginx im Container lauscht nur auf IPv4, `localhost` löste nach `::1` auf
  und der Container galt als *unhealthy*. Gleiche Korrektur in der Prod-Compose und in
  `verifleet/docker-compose.test.yml`.

### 2026-08-30 · docs — Ergänzungen für VeriFleet Release 2 (de + en)

- **Benutzer bearbeiten:** Mobil-Telefonnummer im internationalen Format (E.164, automatische
  Normalisierung), Pflicht „mindestens ein Kontaktweg", neues Feld **Bevorzugter Kontaktkanal**
  (Standard (Firma) / E-Mail / SMS mit Rückfall), Historie-Eintrag **„Aufforderung erneut
  versandt"** mit Detailfeldern (Kontrollart, Zustellung, Kanal/Empfänger, Ausgelöst über) und
  15-Minuten-Wartezeit.
- **Firma bearbeiten:** **Standard-Kontaktkanal** (Erben / E-Mail / SMS) in „Erinnerungen &
  Führerschein-Ablauf", Vererbung und Fahrer-Override erklärt.
- **Nachkontrolle:** Dokumenttyp-Prüfung an der Vorderseite, Rückseite separat; automatisches
  Schließen doppelter Nachkontrollen nach erfolgreicher Kontrolle.
- Bewusst **nicht** dokumentiert: der abweichende Kontrollempfänger (in der Oberfläche
  ausgeblendet, VeriFleet #61).

### 2026-07-14 · docs — Komplette inhaltliche Neuauflage (de + en)

- **Neu (9 Seiten × 2 Sprachen):** Reporting (6 Auswertungs-Tabs), Einstellungen/eigene
  Rollen, Abrechnung, Mail-OAuth, Zwei-Faktor-Authentifizierung, UVV-Unterweisung
  (E-Learning/Dekra), Fahrerqualifikationsnachweis (FQN), Design & Branding
  (Mandanten-CI mit Vererbung), NFC-Siegel.
- **Englische Fassung** aller 17 Bestandsseiten ergänzt (`*.en.md`, Suffix-Struktur).
- **Bestandsseiten aktualisiert:** Nachkontrolle-Detail um die Entscheidungslogik
  (Genehmigen = Begründung optional, Ablehnen = Pflicht ≥ 10 Zeichen) ergänzt; neue
  Screenshots (Dashboard, Benutzerliste, Nachkontroll-Queue) aus der
  Screenshot-Automatik (`tools/`); Querverweise auf die neuen Seiten.
- **Navigation** um die Sektionen Prüfarten, Reporting und Administration erweitert,
  inkl. englischer Nav-Übersetzungen.
- **Screenshots:** DSGVO-konform aus synthetischen Demo-Daten erzeugt, je Sprache
  lokalisiert (`bild.png` = de, `bild.en.png` = en).
- Build aller 3 Mandanten `--strict`-sauber; Docker-Smoke-Test bestanden.

### 2026-07-14 · infra — Repo-Sanierung & Self-Hosted-Deploy (Commits `157222d`, `53ec3fa`, `c06a2b5`)

- mkdocs-Konfiguration auf `mkdocs.base.yml` + Mandanten-Overlays (`INHERIT`) umgestellt;
  Mehrsprachigkeit via `mkdocs-static-i18n`; GitHub-Pages-Workflows ersetzt durch
  Container-Deploy (GHCR → SSH mit Forced Command); Screenshot-/Demo-Daten-Tooling
  unter `tools/`.
