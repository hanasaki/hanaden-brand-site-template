# Delivery lifecycle

A change starts with a reader task. For example, a reviewer needs to open a specific module directly from a message.

| Stage | Accountable role | Required evidence |
|---|---|---|
| Define | Product owner | Reader, intended outcome and exceptions |
| Specify | Author | Example input and expected destination |
| Build | Engineer | Failing example followed by a passing fix |
| Qualify | Reviewer | Phone and desktop walkthrough |
| Publish | Maintainer | Approved version and recovery copy |
| Observe | Product owner | Successful task or a linked defect |

## Decide whether to change

Reuse a working feature when it meets the requirement. Configure a difference before adding behavior. Refactor when repeated fixes have a common cause. Replace only when measured shortcomings justify migration and recovery costs.

## Acceptance

A successful build cannot prove that a reviewer can reach the site. Check the actual URL from a reader session. Keep the change open if the target is inaccessible.

---

Copyright © 2026 Frederick Bloom · Hanaden | SPDX-License-Identifier: AGPL-3.0-only
