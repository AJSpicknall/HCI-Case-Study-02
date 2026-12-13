# Form Validation and Error Recovery

## Purpose

The purpose of form validation is to prevent users from submitting incorrect or incomplete information while providing clear instructions on how to correct their mistakes. Rather than requiring users to restart the process, the system allows them to correct individual fields while retaining their other information.

## Validation Requirements

| Field | Requirement | Error Message |
| --- | --- | --- |
| Full Name | Cannot be empty or contain only whitespace | Please enter your full name. |
| Date of Birth | Must contain a valid date that is not in the future | Please enter a valid date of birth. |
| License Number | Must contain exactly nine numerical digits | Enter exactly nine numerical digits. |
| Email Address | Must contain a valid email format | Enter a valid email address. |

## Error State Behavior

- Invalid fields display a red border and a descriptive error message.
- An error summary identifies how many fields require correction.
- Keyboard focus moves to the first invalid field after an unsuccessful submission.
- Valid information is retained when other fields contain errors.
- Error messages are removed when the associated information becomes valid.
- Users cannot advance until all required information is valid.

## Programmatic Accessibility

The aria-invalid attribute identifies fields that contain incorrect information. The aria-describedby attribute associates each input field with its corresponding error message. The error summary uses an alert role to communicate validation errors to assistive technologies.

Errors are communicated through both visual styling and descriptive text so users do not have to rely on color alone.

## Error Recovery

Users can correct individual fields without restarting the renewal process. Once all fields contain valid information, the system allows the user to continue to the review screen. Starting a new renewal clears all previous validation errors.
