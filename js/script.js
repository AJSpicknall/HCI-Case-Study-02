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

let currentStep = 1;

function showStep(stepNumber) {

    const targetScreen =
        document.getElementById(`step-${stepNumber}`);

    if (!targetScreen) {
        return;
    }

    currentStep = stepNumber;

    // Hide inactive screens
    renewalScreens.forEach(screen => {

        screen.hidden = screen !== targetScreen;

    });

    // Update progress indicator
    progressSteps.forEach((step, index) => {

        const isCurrent =
            index === stepNumber - 1;

        const isCompleted =
            index < stepNumber - 1 ||
            stepNumber === 5;

        step.classList.toggle(
            "current",
            isCurrent
        );

        step.classList.toggle(
            "completed",
            isCompleted
        );

        if (isCurrent) {

            step.setAttribute("aria-current", "step");

        } else {

            step.removeAttribute("aria-current");

        }

    });

    // Move focus to the new screen heading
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

document.getElementById("eligibility-back")
    .addEventListener("click", () => {

        showStep(1);

    });

eligibilityForm.addEventListener("change", () => {

    eligibilityError.textContent = "";

});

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

function updateMaximumDate() {

    const today = new Date();

    const localDate = new Date(
        today.getTime() -
        today.getTimezoneOffset() * 60000
    );

    dateOfBirth.max =
        localDate.toISOString().split("T")[0];

}

updateMaximumDate();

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

    // Store information for the review screen
    personalInformation = {

        fullName: name,

        dateOfBirth:
            formData.get("date-of-birth"),

        licenseNumber:
            formData.get("license-number"),

        emailAddress:
            formData.get("email-address")

    };

    informationError.textContent = "";

    informationForm.querySelectorAll("[aria-invalid]")
        .forEach(input => {

            input.removeAttribute("aria-invalid");

        });

    populateReview();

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

    const [year, month, day] =
        dateString.split("-").map(Number);

    const date = new Date(year, month - 1, day);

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

    submitRenewal.disabled =
        !confirmInformation.checked;

    reviewError.textContent = "";

    if (confirmInformation.checked) {

        statusMessage.textContent =
            "Information confirmed. Submit Renewal is now available.";

    } else {

        statusMessage.textContent =
            "Confirmation removed. Submit Renewal is disabled.";

    }

});

// ==============================
// Confirmation Screen Elements
// ==============================

const confirmationNumber =
    document.getElementById("confirmation-number");

const confirmationName =
    document.getElementById("confirmation-name");

const confirmationDate =
    document.getElementById("confirmation-date");

let renewalCompleted = false;

// ==============================
// Generate Confirmation Number
// ==============================

function generateConfirmationNumber() {

    const randomValues = new Uint32Array(1);

    window.crypto.getRandomValues(randomValues);

    const identifier = randomValues[0]
        .toString(16)
        .padStart(8, "0")
        .toUpperCase();

    return `DEMO-${identifier}`;

}

// ==============================
// Populate Confirmation Screen
// ==============================

function populateConfirmation() {

    confirmationNumber.textContent =
        generateConfirmationNumber();

    confirmationName.textContent =
        personalInformation.fullName;

    confirmationDate.textContent =
        new Date().toLocaleDateString("en-US", {

            year: "numeric",
            month: "long",
            day: "numeric"

        });

}

// ==============================
// Renewal Submission
// ==============================

reviewForm.addEventListener("submit", event => {

    event.preventDefault();

    // Prevent repeated or out-of-sequence submission
    if (renewalCompleted || currentStep !== 4) {

        return;

    }

    // Verify user confirmation
    if (!confirmInformation.checked) {

        reviewError.textContent =
            "Please confirm your information before submitting.";

        confirmInformation.focus();

        return;

    }

    reviewError.textContent = "";

    // Prevent repeated submission
    submitRenewal.disabled = true;

    // Populate confirmation details
    populateConfirmation();

    renewalCompleted = true;

    // Display the confirmation screen
    showStep(5);

    // Announce successful completion
    statusMessage.textContent =
        "Your simulated driver's license renewal " +
        "has been successfully completed.";

});

// ==============================
// Reset Renewal Process
// ==============================

function resetRenewal() {

    // Reset all form values
    eligibilityForm.reset();

    informationForm.reset();

    reviewForm.reset();

    // Clear stored personal information
    personalInformation = {};

    renewalCompleted = false;

    // Clear error messages
    eligibilityError.textContent = "";

    informationError.textContent = "";

    reviewError.textContent = "";

    // Clear invalid field attributes
    informationForm.querySelectorAll("[aria-invalid]")
        .forEach(input => {

            input.removeAttribute("aria-invalid");

        });

    // Clear review information
    document.getElementById("review-full-name")
        .textContent = "";

    document.getElementById("review-date-of-birth")
        .textContent = "";

    document.getElementById("review-license-number")
        .textContent = "";

    document.getElementById("review-email-address")
        .textContent = "";

    // Clear confirmation information
    confirmationNumber.textContent = "";

    confirmationName.textContent = "";

    confirmationDate.textContent = "";

    // Reset submission button
    confirmInformation.checked = false;

    submitRenewal.disabled = true;

    // Reset expandable requirements
    requirementsToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    requirementsToggle.textContent =
        "View Renewal Requirements";

    renewalRequirements.hidden = true;

    // Refresh maximum date of birth
    updateMaximumDate();

    // Clear previous status announcements
    statusMessage.textContent = "";

    // Return to the introduction screen
    showStep(1);

    statusMessage.textContent =
        "A new renewal has been started. " +
        "Previous information has been cleared.";

}

// ==============================
// Start New Renewal Button
// ==============================

document.getElementById("restart-renewal")
    .addEventListener("click", resetRenewal);
