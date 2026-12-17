# Optional fields

## Description

Authors can mark any placed field optional.

The choice is stored on the field and checked when a recipient signs, finishes, and when the PDF is sealed.

An example of an optional field would be:

"Initial the managed backup option you want, and leave the other line blank."

## Decisions

- Not adding a database column. `fieldMeta.required` already exists, so existing documents need no migration.
- Not treating a missing `required` flag as optional on signature, initials, name, email and date. Those stay required unless an author sets the flag to false.
- Not changing text, number, checkbox, radio and dropdown fields. Those stay optional unless `required` is true.
- Not auto-filling an optional date when the recipient finishes. Only a required date receives the signing date.
- Not removing empty checkbox or radio options from the sealed PDF. An optional choice left blank still shows its boxes.
- Not stamping the signature placeholder when a signature was left blank.
- Not making free signature optional. It has no field metadata to store the flag.
