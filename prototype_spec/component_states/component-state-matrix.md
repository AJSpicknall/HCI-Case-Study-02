# Component State Matrix

## Interactive Component States

| State | Trigger | Visual Feedback | System Behavior |
| --- | --- | --- | --- |
| Default | Component is available | Standard styling | Accepts user interaction |
| Hover | Pointer moves over component | Background or border changes | Indicates interactivity |
| Focus | Component receives keyboard focus | Blue focus outline | Supports keyboard interaction |
| Active | User presses a button | Darker background | Indicates activation |
| Disabled | Required conditions are not met | Gray background and text | Prevents interaction |
| Loading | Renewal is submitted | Spinner and processing message | Prevents duplicate submissions |
| Error | Validation or submission fails | Red styling and descriptive message | Allows users to correct errors |

## Component Applicability

| Component | Default | Hover | Focus | Active | Disabled | Loading | Error |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Primary Button | Yes | Yes | Yes | Yes | Yes | Yes | N/A |
| Secondary Button | Yes | Yes | Yes | Yes | Yes | N/A | N/A |
| Text Input | Yes | Yes | Yes | N/A | N/A | N/A | Yes |
| Radio Button | Yes | Yes | Yes | N/A | N/A | N/A | N/A |
| Confirmation Checkbox | Yes | Yes | Yes | N/A | Yes | N/A | N/A |
| Requirements Toggle | Yes | Yes | Yes | Yes | N/A | N/A | N/A |
| Submission Status | N/A | N/A | N/A | N/A | N/A | Yes | Yes |

## Interaction Feedback

Each interactive component provides visual feedback to help users understand its current state. Keyboard focus indicators, descriptive error messages, and processing announcements provide additional accessibility support.

The simulated submission process displays immediate loading feedback during a three-second processing delay. If submission fails, users can retry without losing their previously entered information.
