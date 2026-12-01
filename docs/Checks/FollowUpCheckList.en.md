# Follow-up checks

This list shows all driving-licence checks that were not approved automatically and are waiting for a decision
(heading "Verification required"). It covers the selected company and all its subsidiaries.

![List "Verification required"](images/nachkontrolle-queue.en.png){ border-effect="line" thumbnail="true" width="100%" }

## Navigation path

1. **Left sidebar** > **Follow-up check**

## Table overview

| Column | Meaning |
|--------|---------|
| **Name** | Driver whose check is waiting for manual review. |
| **planned** | Time the check was created. By default the newest is at the top. |
| **Company** | The driver's company. |
| **Reason** | The criteria that sent the check to manual review, for example "Image pattern 2 (Front) 74 %". For older checks without stored criteria the column stays empty. |

## Low risk

Checks get the **low risk** label when exactly one weighted criterion missed its limit by at most 5 percentage
points: a single image pattern just below the minimum, or the overall score just below the acceptance threshold.
Such cases can usually be decided quickly.

The **Low risk first** switch moves these checks to the top of the list. Switched off, the list is sorted by date
again.

## Functions

- Clicking a row opens the [follow-up check detail view](FollowUpCheck.md).
- After a decision the row disappears from the list. After a query to the driver it stays until the check is
  completed.
- A driver can have several checks in the list after uploading more than once. If a later upload is approved
  automatically, the system usually closes the older open follow-up checks itself (see
  [Several uploads by the same driver](FollowUpCheck.md#several-uploads-by-the-same-driver)).
