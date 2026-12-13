# Renewal Navigation Specification

## Purpose

The purpose of the navigation system is to guide users through the driver's license renewal process in a clear and organized manner. The process is divided into five screens to reduce cognitive load and help users understand their progress.

## Screen Transitions

| Current Screen | User Action | Condition | Destination |
| --- | --- | --- | --- |
| Introduction | Start Renewal | None | Eligibility |
| Eligibility | Continue | Both answers are Yes | Personal Information |
| Eligibility | Continue | Either answer is No | Remain on Eligibility |
| Eligibility | Back | None | Introduction |
| Personal Information | Continue | All fields are valid | Review |
| Personal Information | Continue | Invalid or missing information | Remain on Personal Information |
| Personal Information | Back | None | Eligibility |
| Review | Edit Information | None | Personal Information |
| Review | Back | None | Personal Information |
| Review | Submit Renewal | Confirmation is checked | Confirmation |
| Confirmation | Start New Renewal | None | Introduction |

## Navigation Behavior

- Only one renewal screen is displayed at a time.
- The progress indicator updates whenever the user changes screens.
- Previously entered information is retained during backward navigation.
- Users must satisfy the required conditions before advancing.
- Starting a new renewal clears all previously entered information.

## Accessibility Considerations

- Keyboard focus moves to the heading of the newly displayed screen.
- Hidden screens are removed from the keyboard navigation order.
- The current step is identified using the aria-current attribute.
- Interactive buttons have visible keyboard focus indicators.
- Navigation can be completed using a keyboard without requiring a mouse.
