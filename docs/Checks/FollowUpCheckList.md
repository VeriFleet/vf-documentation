# Nachkontrolle

Diese Liste zeigt alle Führerscheinkontrollen, die nicht automatisch abgenommen wurden und auf eine Entscheidung
warten (Überschrift „Nachprüfung erforderlich“). Sie umfasst die gewählte Firma und alle ihre Tochterfirmen.

![Liste „Nachprüfung erforderlich“](images/nachkontrolle-queue.png){ border-effect="line" thumbnail="true" width="100%" }

## Navigationspfad

1. **Linke Seitenleiste** > **Nachkontrolle**

## Tabellenübersicht

| Spalte | Bedeutung |
|--------|-----------|
| **Name** | Fahrer, dessen Kontrolle in der Nachkontrolle liegt. |
| **geplant** | Zeitpunkt, zu dem die Kontrolle erstellt wurde. Standardmäßig steht die neueste oben. |
| **Firma** | Firma des Fahrers. |
| **Grund** | Die Kriterien, die die Kontrolle in die Nachkontrolle geschickt haben, zum Beispiel „Bildmuster 2 (Vorderseite) 74 %“. Bei älteren Kontrollen ohne gespeicherte Kriterien bleibt die Spalte leer. |

## Geringes Risiko

Die Markierung **geringes Risiko** bekommen Kontrollen, bei denen genau ein gewichtetes Kriterium seine Grenze um
höchstens 5 Prozentpunkte verfehlt hat: ein einzelnes Bildmuster knapp unter dem Mindestwert oder der Gesamtwert
knapp unter der Abnahmeschwelle. Solche Fälle lassen sich meist schnell entscheiden.

Der Schalter **Geringes Risiko zuerst** stellt diese Kontrollen an den Anfang der Liste. Ausgeschaltet ist die Liste
wieder nach Datum sortiert.

## Funktionen

- Ein Klick auf eine Zeile öffnet die [Detailansicht der Nachkontrolle](FollowUpCheck.md).
- Nach einer Entscheidung verschwindet die Zeile aus der Liste. Nach einer Rückfrage an den Fahrer bleibt sie
  stehen, bis die Kontrolle abgeschlossen ist.
- Von einem Fahrer können mehrere Kontrollen in der Liste stehen, wenn er mehrfach hochgeladen hat. Wird ein
  späterer Upload automatisch abgenommen, schließt das System ältere offene Nachkontrollen meist selbst (siehe
  [Mehrere Uploads desselben Fahrers](FollowUpCheck.md#mehrere-uploads-desselben-fahrers)).
