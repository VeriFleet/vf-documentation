# Reiter „Plattform“

Abrechnung, Datenquelle, Prüfkriterien und Technik. Der Reiter trägt die Kennzeichnung **„nur Admins“**.

!!! note "Wer sieht welchen Abschnitt?"
    Bei Tochterfirmen gibt es den Reiter, sobald Sie einen Abschnitt sehen dürfen. Bei der obersten Firma enthält er nur
    die Prüfkriterien, damit dort ein Standard für alle Firmen darunter festgelegt werden kann.
    **Abrechnung**: Recht `AlterCompanyBilling` · **Woher die Fahrerdaten kommen**: `CaranoImport` (Rolle „Carano-Import
    berechtigt“) · **Prüfkriterien der Führerscheinkontrolle**: `ManageScoreThresholds` · **Technische Einstellungen**:
    `AlterCorporateIdentity`. Der Administrator hat alle Rechte; weitere vergibt er über benutzerdefinierte Rollen.

![Reiter „Plattform“ einer Tochterfirma: Abrechnung, Woher die Fahrerdaten kommen, Prüfkriterien der Führerscheinkontrolle](images/company-edit-platform.png){ border-effect="line" thumbnail="true" width="500" }

## Abrechnung

| Auswahl | Bedeutung |
|---|---|
| **Nicht abrechnen** | Für die Firma wird nichts berechnet. |
| **Eigene Rechnung** | Die Firma bekommt eine eigene Rechnung. |
| **Über die Mutterfirma** | Die Kosten stehen auf der Rechnung der nächsthöheren Firma, die eine eigene Rechnung hat; darunter steht, welche das ist. Hat keine übergeordnete Firma eine eigene Rechnung, wird nicht abgerechnet. |

Siehe auch [Abrechnung](../Admin/invoices.md).

## Woher die Fahrerdaten kommen

Datenquelle der Fahrer (Wie Mutterfirma, Manuell, Carano, REST-Schnittstelle), Carano-Zugangsdaten und
API-Schlüssel. Die **Umstellung der Datenquelle** und die **API-Schlüssel** wirken sofort; die **Carano-Zugangsdaten** und die
Einstellungen zu **ausgeschiedenen Fahrern** gelten erst nach „Speichern“ oben rechts, obwohl der ganze Abschnitt das Kennzeichen
„wirkt sofort“ trägt. Ausführlich: [Fahrerdaten & Schnittstelle](company-driver-data.md).

## Prüfkriterien der Führerscheinkontrolle

Legt fest, welche Führerscheinkontrollen automatisch abgenommen werden. Gilt nur für die Führerscheinkontrolle.
**Abgelehnt wird nie automatisch:** Was die Abnahmeschwelle nicht erreicht, geht in die
[Nachkontrolle](../Checks/FollowUpCheck.md), und dort entscheidet ein Mensch.

Abnahmeschwelle und gewichtete Kriterien haben je **Übernehmen** und **Eigener Wert** (bei den Kriterien
**Eigene Einstellung**). „↳ Übernommen von …“ zeigt den wirksamen Wert und die Firma, von der er kommt. Bei der obersten
Firma heißt die Alternative **Systemstandard**; ein gelber Hinweis nennt dort, für wie viele Firmen darunter die
Einstellung gilt, solange diese keinen eigenen Wert setzen.

![Prüfkriterien mit eigener Abnahmeschwelle, eigener Gewichtung und berechneter Vorschau](images/company-edit-criteria.png){ border-effect="line" thumbnail="true" width="500" }

| Einstellung | Was sie bewirkt |
|---|---|
| **Abnahmeschwelle** | Erreicht der Gesamtwert einer Kontrolle diese Schwelle und schlägt kein K.-o.-Kriterium an, wird sie automatisch abgenommen. Darunter geht sie in die Nachkontrolle. Empfohlen sind 85 %. Ist in der ganzen Kette keine Schwelle gesetzt, entscheidet die Sicherheitsprüfung der KI: Jedes Bildmuster, das die KI nicht bestätigt, führt dann in die Nachkontrolle. Bei 0 % wird jede Kontrolle abgenommen, bei der kein K.-o.-Kriterium anschlägt und kein Bildmuster unter dem Mindestwert liegt; die Seite warnt davor. |
| **Gewichtete Kriterien** | Aus **Bildmuster**, **Bildqualität** und **Texterkennung** entsteht der Gesamtwert. Je Kriterium ein **Gewicht**; „Wirksamer Anteil“ zeigt seinen Anteil an der Summe, die Gewichte müssen nicht 100 ergeben. Ein Kriterium mit Gewicht 0 „zählt nicht“ und erscheint in der Nachkontrolle nur als Hinweis. Mindestens ein Kriterium braucht ein Gewicht über 0, sonst gibt es keinen Gesamtwert und jede Kontrolle geht in die Nachkontrolle. Standard: Bildmuster 100, Bildqualität 0, Texterkennung 0. Viele einwandfreie Kontrollen haben bei der Bildqualität einen Befund; ein Gewicht über 0 erhöht die Zahl der Nachkontrollen deutlich. |
| **Mindestwert je Bildmuster** | Teil der eigenen Einstellung. Ein einzelnes Bildmuster, das die KI nicht bestätigt, gilt trotzdem als in Ordnung, wenn es diesen Wert erreicht und die Bildqualität stimmt. Bei schlechter Bildqualität oder ohne Messwert hilft der Mindestwert nicht. Wirkt nur mit gesetzter Abnahmeschwelle. Standard: 78 %. |
| **Auf Standard zurücksetzen** | Setzt Gewichte und Mindestwert auf den Standard zurück. |

**K.-o.-Kriterien** sind nicht einstellbar. Sie führen immer in die Nachkontrolle, egal wie hoch der Gesamtwert ist:
falsches Dokument, Rückseite nicht erkannt, abgelaufen oder Umtauschfrist überschritten, Nachname weicht ab,
Führerscheinnummer weicht ab, Echtheit der Aufnahme nicht bestätigt, Foto nicht eingebettet, anderes Sicherheitsmerkmal
nicht bestätigt.

### Vorschau

**Vorschau berechnen** rechnet die Kontrollen der letzten 30 Tage dieser Firma und ihrer Tochterfirmen mit den
eingestellten Werten nach, auch wenn sie noch nicht gespeichert sind. Dabei ändert sich nichts. Das Ergebnis zeigt:

- wie viele Kontrollen ausgewertet wurden und wie viele davon bisher in der Nachkontrolle waren,
- wie viele Nachkontrollen entfallen würden, darunter solche, die ein Prüfer abgelehnt hat. Diese Kontrollen würden mit
  den neuen Werten automatisch abgenommen.
- wie viele bisher automatisch abgenommene Kontrollen neu in die Nachkontrolle gingen.

Ist eine der beiden letzten Zahlen über 0, erscheint das Ergebnis gelb.

### Speichern

Die Werte gelten nach „Speichern“ für alle Kontrollen, die danach verarbeitet werden. Bereits verarbeitete
Kontrollen behalten die Werte, mit denen sie geprüft wurden. Wählen Sie bei der Abnahmeschwelle „Eigener Wert“, muss ein
Wert eingetragen sein, sonst lässt sich nicht speichern.

## Technische Einstellungen

Der Bereich steht immer offen am Ende des Reiters.

- **Technik der Mails:** Fahrersoftware-URL, Adminsoftware-URL, Absenderadresse beim VeriFleet-Postfach, Splash-Link,
  E-Mail Adaptionen und Fassung der Hilfe. Änderbar, wenn unter [Kommunikation › Angaben in den Mails](company-edit-communication.md)
  **„Eigene Angaben festlegen“** gewählt ist; sonst gelten die Werte der Mutterfirma.

    | Feld | Was es bewirkt |
    |---|---|
    | **Fahrersoftware-URL** | Webadresse der Fahrer-Seite; daraus entsteht der Link in den Aufforderungs-Mails (ein „/“ am Ende ergänzt VeriFleet selbst). Pflichtfeld. |
    | **Adminsoftware-URL** | Webadresse dieser Verwaltungsoberfläche; Link in der Mail mit den Zugangsdaten für neue Benutzer. Pflichtfeld. |
    | **Absenderadresse beim VeriFleet-Postfach (optional)** | Gilt nur, wenn die Mails über das VeriFleet-Postfach gehen (kein eigenes und kein von der Mutterfirma übernommenes Postfach). Leer = Standardabsender von VeriFleet. |
    | **Splash-Link** | Zusätzlicher Link für eigene Mail-Texte (Platzhalter `{{splashLink}}`); die mitgelieferten Mails verwenden ihn nicht. |
    | **E-Mail Adaptionen** | Aussehen der Aufforderungs-Mail: „Standard“ oder eine Sondervariante für bestimmte Kundenaktionen (Testdrive). |
    | **Fassung der Hilfe** | Welche Fassung dieser Hilfe die Konten der Firma und ihrer Tochterfirmen sehen (VeriFleet, Fleet-Hub oder Bamaka). Tochterfirmen mit eigenen Angaben in den Mails haben eine eigene Auswahl. Ändern erfordert das Recht `AlterCorporateIdentity`. |

- **Eigenes CSS für die Oberfläche:** Experten-CSS, wird zuletzt angewendet und überschreibt die
  Einstellungen im [Erscheinungsbild](company-edit-appearance.md). Nur für Profis.
