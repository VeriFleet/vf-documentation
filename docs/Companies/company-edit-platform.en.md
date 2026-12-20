# Tab "Platform"

Billing, data source, check criteria and technical settings. The tab is marked **"admins only"**.

!!! note "Who sees which section?"
    For subsidiaries the tab exists as soon as you may see a section. For the top company it only contains the check
    criteria, so a default for all companies below can be set there.
    **Billing**: `AlterCompanyBilling` permission · **Where the driver data comes from**: `CaranoImport` (role "Carano
    import authorized") · **Check criteria for the driving licence check**: `ManageScoreThresholds` · **Technical settings**:
    `AlterCorporateIdentity`. The administrator has all permissions and grants further ones through custom roles.

![Tab "Platform" of a subsidiary: billing, where the driver data comes from, check criteria for the driving licence check](images/company-edit-platform.en.png){ border-effect="line" thumbnail="true" width="500" }

## Billing

| Choice | Meaning |
|---|---|
| **Do not bill** | Nothing is charged for the company. |
| **Own invoice** | The company receives its own invoice. |
| **Via the parent company** | The costs appear on the invoice of the nearest higher company that has its own invoice; the line below says which one. If no parent company has its own invoice, nothing is billed. |

See also [Billing](../Admin/invoices.md).

## Where the driver data comes from

Data source of the drivers (As parent company, Manual, Carano, REST interface), Carano credentials and API keys.
**Switching the data source** and the **API keys** take effect immediately; the **Carano credentials** and the settings for **departed drivers** apply only after
"Save" at the top right, even though the whole section carries the "takes effect immediately" mark. In detail: [Driver data & interface](company-driver-data.md).

## Check criteria for the driving licence check

Defines which driving licence checks are accepted automatically. Applies to the driving licence check only.
**Nothing is rejected automatically:** whatever misses the acceptance threshold goes to
[manual review](../Checks/FollowUpCheck.md), where a person decides.

The acceptance threshold and the weighted criteria each offer **Inherit** and **Own value** (for the criteria
**Own setting**). "↳ Inherited from …" shows the effective value and the company it comes from. For the top company the
alternative is called **System default**; a yellow notice there says how many companies below it the setting applies to,
as long as they do not set their own value.

![Check criteria with own acceptance threshold, own weighting and a calculated preview](images/company-edit-criteria.en.png){ border-effect="line" thumbnail="true" width="500" }

| Setting | What it does |
|---|---|
| **Acceptance threshold** | If the overall score of a check reaches this threshold and no knock-out criterion is triggered, it is accepted automatically. Below it, the check goes to manual review. 85 % is recommended. If no threshold is set anywhere in the chain, the AI security check decides: every image pattern the AI does not confirm then leads to manual review. At 0 % every check is accepted unless a knock-out criterion is triggered or an image pattern falls below the minimum; the page warns about this. |
| **Weighted criteria** | The overall score is made up of **Image patterns**, **Image quality** and **Text recognition**. Each criterion has a **Weight**; "Effective share" shows its share of the sum, the weights do not have to add up to 100. A criterion with weight 0 "does not count" and is shown in manual review as a hint only. At least one criterion needs a weight above 0, otherwise there is no overall score and every check goes to manual review. Default: image patterns 100, image quality 0, text recognition 0. Many flawless checks have an image quality finding; a weight above 0 clearly increases the number of manual reviews. |
| **Minimum per image pattern** | Part of the own setting. A single image pattern that the AI does not confirm still counts as fine if it reaches this value and the image quality is good. With poor image quality or without a measured value the minimum does not help. Only applies with an acceptance threshold set. Default: 78 %. |
| **Reset to default** | Resets the weights and the minimum to the default. |

**Knock-out criteria** are not configurable. They always lead to manual review, however high the overall score:
wrong document, back side not recognised, expired or exchange deadline passed, last name differs, licence number differs,
authenticity of the capture not confirmed, photo not embedded, other security feature not confirmed.

### Preview

**Calculate preview** recalculates the checks of the last 30 days of this company and its subsidiaries with the values
set, even if they are not saved yet. Nothing is changed. The result shows:

- how many checks were evaluated and how many of them were in manual review so far,
- how many manual reviews would no longer be needed, including those a reviewer rejected. These checks would be
  accepted automatically with the new values.
- how many checks accepted automatically so far would newly go to manual review.

If either of the last two numbers is above 0, the result is shown in yellow.

### Saving

After "Save", the values apply to all checks processed from then on. Checks already processed keep the values they were
checked with. If you choose "Own value" for the acceptance threshold, a value must be entered, otherwise saving is not
possible.

## Technical settings

The area is always open at the end of the tab.

- **Email technical settings:** driver software URL, admin software URL, sender address for the VeriFleet mailbox,
  splash link, e-mail adaptations and help edition. Editable when **"Set own details"** is chosen under
  [Communication › Details in the emails](company-edit-communication.md); otherwise the parent company's values apply.

    | Field | What it does |
    |---|---|
    | **Driver software URL** | Web address of the driver page; the link in the request mails is built from it (VeriFleet adds a trailing "/" itself). Required. |
    | **Admin software URL** | Web address of this administration interface; link in the mail with the credentials for new users. Required. |
    | **Sender address for the VeriFleet mailbox (optional)** | Applies only when mails go through the VeriFleet mailbox (neither an own nor an inherited mailbox). Empty = VeriFleet's default sender. |
    | **Splash-Link** | Additional link for your own mail texts (placeholder `{{splashLink}}`); the built-in mails do not use it. |
    | **E-mail adaptations** | Look of the request mail: "Standard" or a special variant for certain customer campaigns (test drive). |
    | **Help edition** | Which edition of this help the accounts of the company and its subsidiaries see (VeriFleet, Fleet-Hub or Bamaka). Subsidiaries with their own details in the emails have their own choice. Changing it requires the `AlterCorporateIdentity` permission. |

- **Custom CSS for the interface:** expert CSS, applied last and overriding the settings in the
  [appearance](company-edit-appearance.md). For professionals only.
