# Recording a completed clinical review

All guides start as “Independent clinical review pending”. The clinical review
record is separate from the date the editorial team checked a guide's sources.

After a clinician has completed an independent review of a guide (including any
child explorer version) and agreed to the attribution, add an entry for that
guide's ID in `content/clinical-review.ts`. The ID is the part after
`/conditions/` in the guide’s address; for `/heart`, use `normal-circulation`.

The record uses `status: 'reviewed'`, with optional `reviewerName`,
`reviewerRole`, `reviewedDate` and `nextReviewDate`. Use actual dates in
`YYYY-MM-DD` format. The guide shows only fields with usable values and search
engines get the review date and named reviewer when supplied. Set the status
back to `pending` if substantive edits require a fresh review.

The feedback link opens an email draft with the guide title and link. Heart Up
Close does not collect or send the message. To change the recipient, update
`content/feedback.ts` with an approved public inbox.
