# Nachkontrolle – Detailansicht

Ein Klick auf eine Zeile in der [Liste der Nachkontrollen](FollowUpCheckList.md) öffnet die Detailansicht
(Titel „Nachprüfung“). Sie zeigt von oben nach unten:

1. den **Kopfbereich** mit den Stammdaten des Fahrers,
2. den **Grund für die Nachkontrolle**,
3. die **geprüften Stellen und Bildmuster** auf Vorder- und Rückseite,
4. zwei Registerkarten: **Prüfergebnis** und **Zusätzliche Daten / Klassen**,
5. die **Entscheidung** mit „Annehmen“ und „Ablehnen“.

![Detailansicht einer Nachkontrolle](images/nachkontrolle-dialog.png){ border-effect="line" thumbnail="true" width="100%" }

## Kopfbereich

Name des Fahrers, **Geburtsdatum**, **FS-Nr. (System)**, also die Führerscheinnummer aus den Stammdaten,
**E-Mail**, **Firma** und der Zeitpunkt, zu dem die Kontrolle erstellt wurde.

**Benutzer bearbeiten** schließt die Nachkontrolle ohne Entscheidung und öffnet den Fahrer.

## Grund für die Nachkontrolle

Der gelbe Kasten nennt die Kriterien, die die Kontrolle in die Nachkontrolle geschickt haben, jeweils mit
gemessenem Wert und Grenze, zum Beispiel:

> Bildmuster 2 (Vorderseite) · 74 % · Mindestwert 78 %

Bei älteren Kontrollen, für die noch keine Kriterien gespeichert sind, stehen dort allgemeine Gründe wie
„Kein Führerschein erkannt“, „Ablauf erkannt“ oder „Schlechte Qualität erkannt“.

## Geprüfte Stellen und Bildmuster

![Geprüfte Stellen und Bildmuster](images/nachkontrolle-bildmuster.png){ border-effect="line" thumbnail="true" width="100%" }

- **Vorder- und Rückseite** stehen nebeneinander, von der KI zugeschnitten und gerade gerückt. Ein Klick auf ein
  Bild vergrößert es.
- Die **Rahmen** zeigen, wo ein Bildmuster gemessen wurde. Bildmuster sind Sicherheitsmerkmale des Führerscheins,
  zum Beispiel das Länderkennzeichen oder Teile des Hologramms. **Grün** heißt bestanden, **rot** nicht bestanden.
- Die **Nummer** am Rahmen gehört zur Kachel darunter. Jede Kachel zeigt den Ausschnitt aus dem Foto des Fahrers
  (**Aufnahme**), daneben dasselbe Muster eines echten Führerscheins (**Vorlage**) und den Übereinstimmungswert in
  Prozent.
- Über jeder Seite steht die Zusammenfassung, etwa „1 von 2 Mustern nicht bestanden“.
- **Mindestwert je Bildmuster**: Liegt ein Muster darunter, geht die Kontrolle in die Nachkontrolle. Der Wert
  stammt aus den Prüfkriterien der Firma.

Vergleichen Sie bei einem roten Muster Aufnahme und Vorlage. Ist das Merkmal nur durch Spiegelung, Unschärfe oder
Schmutz schlecht zu erkennen, hilft meist ein neues Foto (Rückfrage, siehe unten).

Ältere Kontrollen haben kein zugeschnittenes Bild. Dort steht das hochgeladene Foto ohne Rahmen. Nach Ablauf der Aufbewahrungsfrist von 14 Tagen sind die Bilder gelöscht; die
Ansicht weist dann darauf hin.

## Registerkarte „Prüfergebnis“

![Registerkarte „Prüfergebnis“](images/nachkontrolle-pruefergebnis.png){ border-effect="line" thumbnail="true" width="100%" }

**Gesamt-Authentizität** ist der Gesamtwert aus den gewichteten Kriterien. Darunter steht, ob er die
**Abnahmeschwelle** der Firma erreicht. Ist für die Firma keine Abnahmeschwelle gesetzt, dient der Gesamtwert nur
zur Information.

**Geprüfte Kriterien** listet alle Kriterien der Kontrolle, verteilt auf zwei Karten. Jede Zeile zeigt das Ergebnis
(grüner Haken oder rotes Kreuz), den Wert, die Grenze und die Rolle des Kriteriums. Nicht erfüllte Kriterien sind
rot hervorgehoben.

| Rolle | Bedeutung |
|---|---|
| **K.-o.** | Muss erfüllt sein. Ist es nicht erfüllt, geht die Kontrolle immer in die Nachkontrolle, egal wie hoch der Gesamtwert ist. Beispiele: Dokumenttyp, Gültigkeit, Nachname, Führerscheinnummer, Echtheit der Aufnahme. |
| **gewichtet** | Fließt in den Gesamtwert ein. Jedes Bildmuster muss zusätzlich den Mindestwert erreichen; bei schlechter Bildqualität zählt nur ein bestandenes Muster. |
| **Hinweis** | Wird angezeigt, entscheidet aber nicht. Beispiele: Bildqualität, Texterkennung. |

Mit gesetzter Abnahmeschwelle wird eine Kontrolle automatisch abgenommen, wenn kein K.-o.-Kriterium anschlägt,
jedes Bildmuster in Ordnung ist und der Gesamtwert die Abnahmeschwelle erreicht. Sonst landet sie in der
Nachkontrolle.

Bei älteren Kontrollen ist die Liste aus der gespeicherten Prüfantwort abgeleitet; ein Hinweis über der Liste sagt
das. Bei sehr alten Kontrollen erscheinen stattdessen die **Detail-Faktoren**.

## Registerkarte „Zusätzliche Daten / Klassen“

![Registerkarte „Zusätzliche Daten / Klassen“](images/nachkontrolle-daten-klassen.png){ border-effect="line" thumbnail="true" width="100%" }

**Zusätzliche Daten** zeigt, was die KI vom Dokument gelesen hat: Dokumenttyp, Führerscheinnummer, Vor- und
Nachname, Geburtsdatum und -ort, Ausstellungsdatum, -behörde und -land sowie das Ablaufdatum. „n.V.“ heißt: nicht
gelesen.

**Ausländischer FS** wird aus dem Ausstellungsland abgeleitet und beim Annehmen beim Fahrer gespeichert. Bei einem
ausländischen Führerschein wird die Nummer nicht auf das deutsche Format (11 Zeichen) geprüft. Stimmt die Angabe
nicht, korrigieren Sie sie nach der Entscheidung unter „Benutzer bearbeiten“ (Häkchen „Ausländischer
Führerschein“).

**Klassen** listet die erkannten Führerscheinklassen mit Datum, Ablauf und Beschränkungen.

## Entscheidung

![Bereich „Entscheidung“](images/nachkontrolle-entscheidung.png){ border-effect="line" thumbnail="true" width="100%" }

### Führerscheinnummer

Oben vergleicht die Ansicht die Nummer aus dem Dokument mit den Stammdaten. Es gibt drei Fälle:

- **Stimmt mit den Stammdaten überein** (oder wurde im Dokument nicht gelesen): Nichts zu tun. Beim Annehmen ändert
  sich die Nummer nicht.
- **Führerscheinnummer weicht ab**: Die abweichenden Zeichen sind markiert. Vergleichen Sie die Nummer mit dem Bild
  und wählen Sie, welche Nummer beim Fahrer stehen soll. Vorausgewählt ist „Stammdaten behalten“; ohne aktive Wahl
  ändert sich nichts. Bei „Andere Nummer eingeben“ lässt sich erst annehmen, wenn eine Nummer eingetragen ist.

    ![Führerscheinnummer weicht ab](images/nachkontrolle-fs-abweichend.png){ border-effect="line" thumbnail="true" width="100%" }

- **Erste Kontrolle**: In den Stammdaten steht noch keine Nummer. Das Feld ist mit der Nummer aus dem Dokument
  vorbelegt. Vergleichen Sie sie mit dem Bild und korrigieren Sie Lesefehler; beim Annehmen wird die Nummer beim
  Fahrer eingetragen.

    ![Erste Kontrolle ohne Führerscheinnummer](images/nachkontrolle-fs-erste-kontrolle.png){ border-effect="line" thumbnail="true" width="100%" }

### Bei Ablehnung oder Rückfrage

Diese Felder gelten nur für „Ablehnen“. „Annehmen“ verschickt keine Mail.

1. **Mail-Vorlage** (Pflicht für „Ablehnen“). Das Etikett vor dem Namen zeigt die Art:
    - **Ablehnung**: Die Kontrolle ist abgelehnt.
    - **Rückfrage**: Sie brauchen vom Fahrer etwas, zum Beispiel ein neues Foto.

    Zur Auswahl stehen nur Vorlagen der geprüften Kontrollart (Führerschein oder FQN). Hat die Firma keine eigene,
    erscheint der „VeriFleet-Standard“.

    Die Vorlagen pflegen Sie unter „Firma bearbeiten“ im Reiter
    [Kommunikation, Abschnitt „Mail-Texte“](../Companies/company-edit-communication.md#mail-texte).
2. **Nachricht an den Fahrer** (optional): Wird in die Mail eingefügt. Der Fahrer liest diesen Text, formulieren
   Sie ihn also sachlich und verständlich.

Sobald eine Vorlage gewählt ist, zeigt die **Vorschau** die Mail so, wie der Fahrer sie erhält.

**Interne Notiz** (optional): Nur für die Akte, sie geht nie an den Fahrer.

Der Kasten über den Buttons zeigt, ob „Ablehnen“ möglich ist: Ohne Mail-Vorlage bleibt der Button gesperrt.

### Annehmen oder Ablehnen

Unter jedem Button steht, was die Entscheidung bewirkt.

| | Annehmen | Ablehnen mit Rückfrage | Ablehnen mit Ablehnung |
|---|---|---|---|
| **Mail an den Fahrer** | keine | Rückfrage-Mail mit Ihrer Nachricht | Ablehnungs-Mail mit Ihrer Nachricht |
| **Kontrolle** | erfolgreich abgeschlossen | bleibt offen und weiter in der Liste der Nachkontrollen | abgelehnt und geschlossen |
| **Aufforderungen** | noch offene Aufforderungen an den Fahrer werden geschlossen | – | eine neue Kontrollaufforderung geht automatisch raus, sofern vom Fahrer kein weiterer Vorgang offen ist |
| **Stammdaten** | Führerscheinnummer nur wie oben gewählt; Geburtsdatum nur, wenn es leer ist; Kennzeichen „Ausländischer Führerschein“ | unverändert | unverändert |

## Abgeschlossene Kontrollen ansehen

Entschiedene Kontrollen lassen sich nachträglich ansehen, solange die Bilder noch aufbewahrt werden: unter
„Benutzer bearbeiten“ in der Liste der Kontrollen über **Prüfung ansehen**. Die Ansicht ist schreibgeschützt. Statt
der Entscheidung zeigt sie **Getroffene Entscheidung**: Ergebnis, Zeitpunkt, wer entschieden hat (oder
„automatisch“), die Nachricht an den Fahrer und die interne Notiz.

## Mehrere Uploads desselben Fahrers

Wird ein weiterer Upload desselben Fahrers am selben Tag oder am Folgetag automatisch abgenommen, schließt das System
die älteren offenen Nachkontrollen dieses Fahrers. Ausgenommen sind Nachkontrollen wegen der Echtheit der Aufnahme
oder eines Sicherheitsmerkmals: Ein sauberer zweiter Upload beweist nicht, dass der erste in Ordnung war. Diese Fälle
bleiben zur Entscheidung stehen.
