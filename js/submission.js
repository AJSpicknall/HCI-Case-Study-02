// ==============================
// Asynchronous Renewal Submission
// ==============================

(() => {

    const processingDelay = 3000;

    const editButton =
        document.getElementById("edit-information");

    const backButton =
        document.getElementById("review-back");

    let isProcessing = false;

    let failNextSubmission = false;

    // ==============================
    // Create Loading Status
    // ==============================

    const loadingStatus = document.createElement("div");

    loadingStatus.id = "submission-loading";

    loadingStatus.className = "loading-status";

    loadingStatus.hidden = true;

    loadingStatus.innerHTML = `
        <span class="loading-spinner"
              aria-hidden="true"></span>

        <div>
            <strong>Processing your renewal...</strong>

            <p>Please wait while your information
               is being processed.</p>
        </div>
    `;

    reviewError.before(loadingStatus);

    // ==============================
    // Update Processing State
    // ==============================

    function setProcessingState(processing) {

        isProcessing = processing;

        loadingStatus.hidden = !processing;

        reviewForm.setAttribute(
            "aria-busy",
            String(processing)
        );

        submitRenewal.disabled =
            processing || !confirmInformation.checked;

        editButton.disabled = processing;

        backButton.disabled = processing;

        confirmInformation.disabled = processing;

        submitRenewal.textContent = processing
            ? "Processing Renewal..."
            : "Submit Renewal";

    }

    // ==============================
    // Simulate Server Processing
    // ==============================

    function simulateSubmission() {

        return new Promise((resolve, reject) => {

            setTimeout(() => {

                if (failNextSubmission) {

                    failNextSubmission = false;

                    reject(
                        new Error("Simulated submission failure")
                    );

                    return;

                }

                resolve();

            }, processingDelay);

        });

    }

    // ==============================
    // Handle Renewal Submission
    // ==============================

    reviewForm.addEventListener("submit", async event => {

        event.preventDefault();

        // Prevent the original immediate submission
        event.stopImmediatePropagation();

        if (
            isProcessing ||
            renewalCompleted ||
            currentStep !== 4
        ) {

            return;

        }

        if (!confirmInformation.checked) {

            reviewError.textContent =
                "Please confirm your information before submitting.";

            confirmInformation.focus();

            return;

        }

        reviewError.textContent = "";

        setProcessingState(true);

        statusMessage.textContent =
            "Processing your renewal. Please wait.";

        try {

            await simulateSubmission();

            populateConfirmation();

            renewalCompleted = true;

            setProcessingState(false);

            submitRenewal.disabled = true;

            showStep(5);

            statusMessage.textContent =
                "Your simulated driver's license renewal " +
                "has been successfully completed.";

        } catch (error) {

            setProcessingState(false);

            statusMessage.textContent = "";

            reviewError.textContent =
                "Your renewal could not be processed. " +
                "Your information has been retained. " +
                "Please try again.";

            submitRenewal.textContent =
                "Retry Submission";

            submitRenewal.focus();

        }

    }, true);

    // ==============================
    // Reset Submission State
    // ==============================

    reviewForm.addEventListener("reset", () => {

        failNextSubmission = false;

        isProcessing = false;

        loadingStatus.hidden = true;

        reviewForm.removeAttribute("aria-busy");

        editButton.disabled = false;

        backButton.disabled = false;

        confirmInformation.disabled = false;

        submitRenewal.disabled = true;

        submitRenewal.textContent = "Submit Renewal";

    });

    // Restore default button text when confirmation changes
    confirmInformation.addEventListener("change", () => {

        if (!isProcessing) {

            submitRenewal.textContent = "Submit Renewal";

        }

    });

    // Restore default button text when editing information
    [editButton, backButton].forEach(button => {

        button.addEventListener("click", () => {

            submitRenewal.textContent = "Submit Renewal";

        });

    });

    // ==============================
    // Developer Testing Function
    // ==============================

    window.simulateRenewalFailure = function () {

        failNextSubmission = true;

        console.info(
            "The next renewal submission will simulate a failure."
        );

    };

})();
