// ==============================
// Accessible Form Validation
// ==============================

(() => {

    const form = document.getElementById("information-form");

    const summary = document.getElementById("information-error");

    const fields = [
        document.getElementById("full-name"),
        document.getElementById("date-of-birth"),
        document.getElementById("license-number"),
        document.getElementById("email-address")
    ];

    let validationAttempted = false;

    // ==============================
    // Create Individual Error Messages
    // ==============================

    fields.forEach(field => {

        const error = document.createElement("p");

        error.id = `${field.id}-error`;

        error.className = "field-error";

        error.hidden = true;

        field.closest(".form-group").appendChild(error);

        // Preserve existing accessibility descriptions
        const descriptions = (
            field.getAttribute("aria-describedby") || ""
        ).split(/\s+/).filter(Boolean);

        // Use the individual field error instead of the summary
        const updatedDescriptions = descriptions.filter(
            id => id !== "information-error"
        );

        updatedDescriptions.push(error.id);

        field.setAttribute(
            "aria-describedby",
            updatedDescriptions.join(" ")
        );

    });

    // ==============================
    // Validate Individual Fields
    // ==============================

    function getFieldError(field) {

        const value = field.value.trim();

        switch (field.id) {

            case "full-name":

                if (!value) {

                    return "Please enter your full name.";

                }

                break;

            case "date-of-birth":

                if (!value || field.validity.badInput) {

                    return "Please enter a valid date of birth.";

                }

                if (field.validity.rangeOverflow) {

                    return "Your date of birth cannot be in the future.";

                }

                break;

            case "license-number":

                if (!/^[0-9]{9}$/.test(value)) {

                    return "Enter exactly nine numerical digits.";

                }

                break;

            case "email-address":

                if (!value) {

                    return "Please enter your email address.";

                }

                if (field.validity.typeMismatch) {

                    return "Enter a valid email address, such as john@example.com.";

                }

                break;

        }

        // Catch any remaining native validation errors
        if (!field.validity.valid) {

            return "Please enter valid information in this field.";

        }

        return "";

    }

    // ==============================
    // Display or Clear Field Errors
    // ==============================

    function validateField(field) {

        const message = getFieldError(field);

        const error = document.getElementById(
            `${field.id}-error`
        );

        if (message) {

            field.setAttribute("aria-invalid", "true");

            error.textContent = message;

            error.hidden = false;

            return false;

        }

        field.removeAttribute("aria-invalid");

        error.textContent = "";

        error.hidden = true;

        return true;

    }

    // ==============================
    // Update Error Summary
    // ==============================

    function updateErrorSummary() {

        const invalidFields = fields.filter(
            field => field.getAttribute("aria-invalid") === "true"
        );

        if (invalidFields.length === 0) {

            summary.textContent = "";

        } else if (invalidFields.length === 1) {

            summary.textContent =
                "Please correct the highlighted field.";

        } else {

            summary.textContent =
                `Please correct the ${invalidFields.length} highlighted fields.`;

        }

    }

    // ==============================
    // Validate Before Submission
    // ==============================

    form.addEventListener("submit", event => {

        validationAttempted = true;

        const invalidFields = fields.filter(
            field => !validateField(field)
        );

        updateErrorSummary();

        if (invalidFields.length > 0) {

            event.preventDefault();

            // Prevent the original submission handler
            event.stopImmediatePropagation();

            // Focus the first invalid field
            invalidFields[0].focus();

        }

    }, true);

    // ==============================
    // Validate Corrected Information
    // ==============================

    form.addEventListener("input", event => {

        if (!validationAttempted) {

            return;

        }

        if (fields.includes(event.target)) {

            validateField(event.target);

            updateErrorSummary();

        }

    });

    form.addEventListener("change", event => {

        if (
            validationAttempted &&
            fields.includes(event.target)
        ) {

            validateField(event.target);

            updateErrorSummary();

        }

    });

    // ==============================
    // Reset Validation State
    // ==============================

    form.addEventListener("reset", () => {

        validationAttempted = false;

        fields.forEach(field => {

            field.removeAttribute("aria-invalid");

            const error = document.getElementById(
                `${field.id}-error`
            );

            error.textContent = "";

            error.hidden = true;

        });

        summary.textContent = "";

    });

    // Use custom messages instead of browser popups
    form.noValidate = true;

})();
