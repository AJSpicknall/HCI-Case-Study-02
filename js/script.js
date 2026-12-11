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
