# Follow-up check — detail view

Clicking a row in the [follow-up check list](FollowUpCheckList.md) opens the detail view (title
"Verification"). From top to bottom it shows:

1. the **header** with the driver's master data,
2. the **reason for manual review**,
3. the **checked areas and image patterns** on the front and back,
4. two tabs: **Check result** and **Additional data / classes**,
5. the **decision** with "Approve" and "Reject".

![Detail view of a follow-up check](images/nachkontrolle-dialog.en.png){ border-effect="line" thumbnail="true" width="100%" }

## Header

The driver's name, **Date of birth**, **License No. (system)**, i.e. the licence number from the master data,
**Email**, **Company** and the time the check was created.

**Edit user** closes the follow-up check without a decision and opens the driver.

## Reason for manual review

The yellow box names the criteria that sent the check to manual review, each with the measured value and the
limit, for example:

> Image pattern 2 (Front) · 74 % · minimum 78 %

For older checks without stored criteria it shows general reasons such as "No driver's license recognized",
"Expiration recognized" or "Poor quality recognized".

## Checked areas and image patterns

![Checked areas and image patterns](images/nachkontrolle-bildmuster.en.png){ border-effect="line" thumbnail="true" width="100%" }

- **Front and back** are shown side by side, cropped and straightened by the AI. Click an image to zoom in.
- The **frames** show where an image pattern was measured. Image patterns are security features of the licence,
  for example the country code or parts of the hologram. **Green** means passed, **red** means failed.
- The **number** on a frame belongs to the tile below. Each tile shows the section of the driver's photo
  (**Captured**), the same pattern on a genuine licence (**Reference**) and the match value in percent.
- Above each side there is a summary, for example "1 of 2 patterns failed".
- **Minimum per image pattern**: a pattern below this value sends the check to manual review. The value comes from
  the company's check criteria.

For a red pattern, compare Captured and Reference. If the feature is merely hard to see because of reflections,
blur or dirt, a new photo usually helps (query, see below).

Older checks have no cropped image; they show the uploaded photo without frames. After the retention period of
14 days the images are deleted, and the view says so.

## "Check result" tab

![Check result tab](images/nachkontrolle-pruefergebnis.en.png){ border-effect="line" thumbnail="true" width="100%" }

**Overall authenticity score** is the overall value of the weighted criteria. Below it, the view says whether it
reaches the company's **acceptance threshold**. If the company has no acceptance threshold, the overall score is
for information only.

**Criteria checked** lists all criteria of the check, split across two cards. Each row shows the result (green
tick or red cross), the value, the limit and the role of the criterion. Criteria that are not met are highlighted
in red.

| Role | Meaning |
|---|---|
| **Knock-out** | Must be met. If it is not, the check always goes to manual review, however high the overall score. Examples: document type, validity, last name, licence number, authenticity of the capture. |
| **weighted** | Counts towards the overall score. Each image pattern must also reach the minimum; with poor image quality only a passed pattern counts. |
| **Hint** | Shown, but does not decide. Examples: image quality, text recognition. |

With an acceptance threshold set, a check is approved automatically when no knock-out criterion fails, every image
pattern is fine and the overall score reaches the acceptance threshold. Otherwise it goes to manual review.

For older checks the list is derived from the stored check response; a note above the list says so. Very old
checks show the **Detailed factors** instead.

## "Additional data / classes" tab

![Additional data / classes tab](images/nachkontrolle-daten-klassen.en.png){ border-effect="line" thumbnail="true" width="100%" }

**Additional data** shows what the AI read from the document: document type, licence number, first and last
name, date and place of birth, issue date, issuing authority and country, and the expiry date. "n.V." means not
read. The field names in this table are shown in German, also in the English interface.

**Foreign licence** is derived from the issuing country and saved on the driver when you approve. For a foreign
licence the number is not checked against the German format (11 characters). If the value is wrong, correct it
after the decision under "Edit user" (tick "Foreign driver's license").

**Classes** lists the recognised licence classes with date, expiry and restrictions.

## Decision

![Decision area](images/nachkontrolle-entscheidung.en.png){ border-effect="line" thumbnail="true" width="100%" }

### Licence number

At the top the view compares the number from the document with the master data. There are three cases:

- **Matches the master data** (or was not read from the document): nothing to do. Approving does not change the
  number.
- **Licence number differs**: the differing characters are highlighted. Compare the number with the image and
  choose which number the driver should have. "Keep the master data" is preselected; without an active choice
  nothing changes. With "Enter a different number" you can only approve once a number is entered.

    ![Licence number differs](images/nachkontrolle-fs-abweichend.en.png){ border-effect="line" thumbnail="true" width="100%" }

- **First check**: the master data has no licence number yet. The field is prefilled with the number from the
  document. Compare it with the image and correct reading errors; approving stores the number on the driver.

    ![First check without licence number](images/nachkontrolle-fs-erste-kontrolle.en.png){ border-effect="line" thumbnail="true" width="100%" }

### When rejecting or asking

These fields only apply to "Reject". "Approve" sends no mail.

1. **Mail template** (required for "Reject"). The label in front of the name shows the kind:
    - **Reject**: the check is rejected.
    - **Query**: you need something from the driver, for example a new photo.

    Only templates for the reviewed type of check (driving licence or FQN) are offered. If the company has none of its
    own, the "VeriFleet default" appears.

    Templates are managed under "Edit company" in the
    [Communication tab, section "Mail texts"](../Companies/company-edit-communication.md#mail-texts).
2. **Message to the driver** (optional): inserted into the mail. The driver reads this text, so keep it factual
   and clear.

As soon as a template is selected, the **preview** shows the mail as the driver will receive it.

**Internal note** (optional): for the record only, never sent to the driver.

The box above the buttons shows whether "Reject" is possible: without a mail template the button stays locked.

### Approve or reject

Below each button the view lists what the decision does.

| | Approve | Reject with a query | Reject with a rejection |
|---|---|---|---|
| **Mail to the driver** | none | query mail with your message | rejection mail with your message |
| **Check** | completed successfully | stays open and remains in the follow-up check list | rejected and closed |
| **Requests** | open requests to the driver are closed | – | a new check request is sent automatically, unless the driver has another open case |
| **Master data** | licence number only as chosen above; date of birth only if empty; "Foreign driver's license" flag | unchanged | unchanged |

## Viewing completed checks

Decided checks can be viewed afterwards as long as the images are retained: under "Edit user", in the list of
checks, via **View check**. The view is read-only. Instead of the decision it shows **Decision made**: outcome,
time, who decided (or "automatic"), the message to the driver and the internal note.

## Several uploads by the same driver

If another upload by the same driver is approved automatically on the same or the following day, the system closes
that driver's older open follow-up checks. Follow-up checks caused by the authenticity of the capture or a security
feature are excluded: a clean second upload does not prove that the first one was fine. These cases stay open for a
decision.
