# Asynchronous Loading and Submission Specification

## Purpose

The purpose of the asynchronous loading state is to provide users with immediate feedback when the system is processing their renewal. Without feedback, users may assume that the website is not working and attempt to submit their information multiple times.

## System Latency

The prototype uses a simulated processing delay of 3,000 milliseconds. Since the processing time exceeds 100 milliseconds, the interface immediately displays a loading indicator and a descriptive status message.

## Submission States

| State | System Behavior |
| --- | --- |
| Default | Submission is disabled until information is confirmed. |
| Enabled | Submission becomes available after confirmation. |
| Processing | A loading indicator and processing message are displayed. |
| Disabled | Submission and navigation controls are temporarily disabled. |
| Success | The user is directed to the confirmation screen. |
| Error | A descriptive error message is displayed. |
| Retry | The user can attempt submission again without reentering information. |

## Duplicate Submission Prevention

During processing, the submission button, confirmation checkbox, Back button, and Edit Information button are disabled. A JavaScript processing flag also prevents additional submission requests from being processed simultaneously.

## Error Recovery

If a simulated submission fails, the user remains on the review screen. Previously entered information is retained, and the submission controls are restored. The user can retry the submission without restarting the renewal process.

## Programmatic Accessibility

The aria-busy attribute communicates when the form is processing information. A live status region announces the processing and completion states to assistive technologies. Submission errors are communicated through an alert region.

The loading spinner is decorative and uses aria-hidden because descriptive text provides the same information. The animation also respects the user's reduced-motion preference.

## Prototype Limitations

All submission requests are simulated locally using JavaScript promises and a timed delay. No information is transmitted to a government service or external database.
