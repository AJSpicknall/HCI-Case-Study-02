
// ==============================
// Renewal Requirements Toggle
// ==============================

const requirementsToggle = document.getElementById(
    "requirements-toggle"
);

const renewalRequirements = document.getElementById(
    "renewal-requirements"
);

requirementsToggle.addEventListener("click", () => {

    const isExpanded =
        requirementsToggle.getAttribute("aria-expanded") === "true";

    requirementsToggle.setAttribute(
        "aria-expanded",
        String(!isExpanded)
    );

    renewalRequirements.hidden = isExpanded;

    requirementsToggle.textContent = isExpanded
        ? "View Renewal Requirements"
        : "Hide Renewal Requirements";

});

// ==============================
// Renewal Screen Navigation
// ==============================

const renewalScreens =
    document.querySelectorAll(".renewal-screen");

const progressSteps =
    document.querySelectorAll(".progress-step");

const statusMessage =
    document.getElementById("status-message");

function showStep(stepNumber) {

    const targetScreen =
        document.getElementById(`step-${stepNumber}`);

    if (!targetScreen) {
        return;
    }

    // Hide inactive screens
    renewalScreens.forEach(screen => {

        screen.hidden = screen !== targetScreen;

    });

    // Update the progress indicator
    progressSteps.forEach((step, index) => {

        step.classList.toggle(
            "current",
            index === stepNumber - 1
        );

        step.classList.toggle(
            "completed",
            index < stepNumber - 1
        );

        if (index === stepNumber - 1) {

            step.setAttribute("aria-current", "step");

        } else {

            step.removeAttribute("aria-current");

        }

    });

    // Move keyboard focus to the new screen heading
    const heading = document.getElementById(
        `step-${stepNumber}-heading`
    );

    if (heading) {
        heading.focus({ preventScroll: true });
    }

    // Return to the top of the page
    window.scrollTo(0, 0);

}

// ==============================
// Introduction Screen
// ==============================

document.getElementById("start-renewal")
    .addEventListener("click", () => {

        showStep(2);

    });

// ==============================
// Eligibility Verification
// ==============================

const eligibilityForm =
    document.getElementById("eligibility-form");

const eligibilityError =
    document.getElementById("eligibility-error");

// Back button
document.getElementById("eligibility-back")
    .addEventListener("click", () => {

        showStep(1);

    });

// Clear the error when an answer changes
eligibilityForm.addEventListener("change", () => {

    eligibilityError.textContent = "";

});

// Validate eligibility answers
eligibilityForm.addEventListener("submit", event => {

    event.preventDefault();

    const answers = new FormData(eligibilityForm);

    const hasLicense =
        answers.get("utah-license");

    const informationCurrent =
        answers.get("information-current");

    // Both answers must be Yes
    if (
        hasLicense !== "yes" ||
        informationCurrent !== "yes"
    ) {

        eligibilityError.textContent =
            "You do not meet the simulated online renewal " +
            "requirements. An alternative renewal method " +
            "may be needed.";

        return;

    }

    eligibilityError.textContent = "";

    showStep(3);

});

// ==============================
// Personal Information Form
// ==============================

const informationForm =
    document.getElementById("information-form");

const informationError =
    document.getElementById("information-error");

const dateOfBirth =
    document.getElementById("date-of-birth");

const fullName =
    document.getElementById("full-name");

// Temporarily store fictional information
let personalInformation = {};

// ==============================
// Date of Birth Validation
// ==============================

const today = new Date();

const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
);

// Prevent future dates of birth
dateOfBirth.max =
    localDate.toISOString().split("T")[0];

// ==============================
// Personal Information Navigation
// ==============================

document.getElementById("information-back")
    .addEventListener("click", () => {

        showStep(2);

    });

// ==============================
// Clear Validation Errors
// ==============================

informationForm.addEventListener("input", event => {

    event.target.removeAttribute("aria-invalid");

    if (event.target === fullName) {

        informationError.textContent = "";

    }

});

// Mark fields rejected by native browser validation
informationForm.addEventListener("invalid", event => {

    event.target.setAttribute("aria-invalid", "true");

}, true);

// ==============================
// Personal Information Submission
// ==============================

informationForm.addEventListener("submit", event => {

    event.preventDefault();

    const formData = new FormData(informationForm);

    const name = formData.get("full-name").trim();

    // Reject names containing only whitespace
    if (!name) {

        informationError.textContent =
            "Please enter your full name.";

        fullName.setAttribute("aria-invalid", "true");

        fullName.focus();

        return;

    }

    // Store the information for the review screen
    personalInformation = {

        fullName: name,

        dateOfBirth:
            formData.get("date-of-birth"),

        licenseNumber:
            formData.get("license-number"),

        emailAddress:
            formData.get("email-address")

    };

    // Clear validation errors
    informationError.textContent = "";

    informationForm.querySelectorAll("[aria-invalid]")
        .forEach(input => {

            input.removeAttribute("aria-invalid");

        });

    // Populate the review screen
    populateReview();

    // Continue to the review screen
    showStep(4);

});

// ==============================
// Review and Submission Screen
// ==============================

const reviewForm =
    document.getElementById("review-form");

const reviewError =
    document.getElementById("review-error");

const confirmInformation =
    document.getElementById("confirm-information");

const submitRenewal =
    document.getElementById("submit-renewal");

// ==============================
// Date Formatting
// ==============================

function formatDate(dateString) {

    // Use local date components to avoid timezone shifts
    const [year, month, day] =
        dateString.split("-").map(Number);

    const date = new Date(year, month - 1, day);

    // Preserve years below 100
    date.setFullYear(year);

    return date.toLocaleDateString("en-US", {

        year: "numeric",
        month: "long",
        day: "numeric"

    });

}

// ==============================
// Populate Review Information
// ==============================

function populateReview() {

    document.getElementById("review-full-name")
        .textContent = personalInformation.fullName;

    document.getElementById("review-date-of-birth")
        .textContent = formatDate(
            personalInformation.dateOfBirth
        );

    document.getElementById("review-license-number")
        .textContent = personalInformation.licenseNumber;

    document.getElementById("review-email-address")
        .textContent = personalInformation.emailAddress;

    // Require confirmation every time information is reviewed
    confirmInformation.checked = false;

    submitRenewal.disabled = true;

    reviewError.textContent = "";

    statusMessage.textContent = "";

}

// ==============================
// Edit Information Button
// ==============================

document.getElementById("edit-information")
    .addEventListener("click", () => {

        showStep(3);

    });

// ==============================
// Review Back Button
// ==============================

document.getElementById("review-back")
    .addEventListener("click", () => {

        showStep(3);

    });

// ==============================
// Confirmation Checkbox
// ==============================

confirmInformation.addEventListener("change", () => {

    // Enable submission only when confirmation is checked
    submitRenewal.disabled =
        !confirmInformation.checked;

    reviewError.textContent = "";

    // Announce the button's updated state
    if (confirmInformation.checked) {

        statusMessage.textContent =
            "Information confirmed. Submit Renewal is now available.";

    } else {

        statusMessage.textContent =
            "Confirmation removed. Submit Renewal is disabled.";

    }

});

// ==============================
// Renewal Submission
// ==============================

reviewForm.addEventListener("submit", event => {

    event.preventDefault();

    // Verify that the user confirmed their information
    if (!confirmInformation.checked) {

        reviewError.textContent =
            "Please confirm your information before submitting.";

        confirmInformation.focus();

        return;

    }

    reviewError.textContent = "";

    // Temporary confirmation until Section 2.12
    alert("Simulated renewal submitted successfully!");

});
