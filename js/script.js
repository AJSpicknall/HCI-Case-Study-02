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

function showStep(stepNumber) {

    const targetScreen =
        document.getElementById(`step-${stepNumber}`);

    if (!targetScreen) {
        return;
    }

    renewalScreens.forEach(screen => {
        screen.hidden = screen !== targetScreen;
    });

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

    const heading = document.getElementById(
        `step-${stepNumber}-heading`
    );

    heading.focus();

    window.scrollTo(0, 0);
}

document.getElementById("start-renewal")
    .addEventListener("click", () => {
        showStep(2);
    });

document.getElementById("eligibility-back")
    .addEventListener("click", () => {
        showStep(1);
    });

// ==============================
// Eligibility Verification
// ==============================

const eligibilityForm =
    document.getElementById("eligibility-form");

const eligibilityError =
    document.getElementById("eligibility-error");

eligibilityForm.addEventListener("change", () => {
    eligibilityError.textContent = "";
});

eligibilityForm.addEventListener("submit", event => {

    event.preventDefault();

    const answers = new FormData(eligibilityForm);

    const hasLicense = answers.get("utah-license");

    const informationCurrent =
        answers.get("information-current");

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

    if (document.getElementById("step-3")) {
        showStep(3);
    } else {
        alert("Eligibility verified!");
    }

});