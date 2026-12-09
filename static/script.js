const API_URL = "";

const form = document.getElementById("prediction-form");
const loading = document.getElementById("loading");
const results = document.getElementById("prediction-results");
const predictButton = document.getElementById("predict-button");
const sampleButton = document.getElementById("sample-button");
const resetButton = document.getElementById("reset-button");
const formMessage = document.getElementById("form-message");

const requiredFields = Array.from(
    form.querySelectorAll("[required]")
);

const dropdownFields = [
    "Gender",
    "Education_Level",
    "Department",
    "Overtime"
];


// =========================================================
// TOAST NOTIFICATION
// =========================================================

function showToast(message) {

    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    window.clearTimeout(showToast.timeout);

    showToast.timeout = window.setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}


// =========================================================
// API STATUS
// =========================================================

function setApiStatus(connected, message) {

    document.getElementById("api-status").textContent = message;

    const dot = document.getElementById("status-dot");

    dot.style.background = connected
        ? "#35B88C"
        : "#C65C58";

    dot.style.boxShadow = connected
        ? "0 0 0 4px rgba(53,184,140,.14)"
        : "0 0 0 4px rgba(198,92,88,.14)";
}


async function checkAPI() {

    try {

        const response = await fetch(`${API_URL}/health`);

        if (!response.ok) {
            throw new Error("API unavailable");
        }

        const data = await response.json();

        if (data.status !== "API is running") {
            throw new Error("Models are not ready");
        }

        setApiStatus(true, "API Connected");

    } catch (error) {

        setApiStatus(false, "API Disconnected");

        console.error("API status check:", error);
    }
}


// =========================================================
// LOAD DROPDOWN CATEGORIES
// =========================================================

async function loadCategories() {

    try {

        const response = await fetch(`${API_URL}/categories`);

        if (!response.ok) {
            throw new Error("Unable to load categories");
        }

        const categories = await response.json();

        if (categories.status) {
            throw new Error(categories.status);
        }

        dropdownFields.forEach(field => {

            const dropdown = document.getElementById(field);

            const placeholder = dropdown.options[0];

            dropdown.replaceChildren(placeholder);

            (categories[field] || []).forEach(value => {

                const option = document.createElement("option");

                option.value = value;
                option.textContent = value;

                dropdown.appendChild(option);

            });

        });

        return categories;

    } catch (error) {

        console.error("Category loading error:", error);

        showToast(
            "Could not load dropdown choices. Refresh and try again."
        );

        throw error;
    }
}


// =========================================================
// FORM PROGRESS
// =========================================================

function updateProgress() {

    const completed = requiredFields.filter(
        field => String(field.value).trim() !== ""
    ).length;

    const total = requiredFields.length;

    document.getElementById("progress-text").textContent =
        `${completed} / ${total} fields`;

    document.getElementById("progress-bar").style.width =
        `${(completed / total) * 100}%`;
}


// =========================================================
// FORM MESSAGES
// =========================================================

function clearFormMessage() {

    formMessage.textContent = "";

    formMessage.className = "form-message";
}


function showFormError(message) {

    formMessage.textContent = message;

    formMessage.className = "form-message error";
}


// =========================================================
// FORM VALIDATION
// =========================================================

function validateForm() {

    clearFormMessage();

    let firstInvalid = null;

    requiredFields.forEach(field => {

        field.classList.remove("invalid");

        if (
            !field.checkValidity() ||
            String(field.value).trim() === ""
        ) {

            field.classList.add("invalid");

            if (!firstInvalid) {
                firstInvalid = field;
            }

        }

    });


    if (firstInvalid) {

        showFormError(
            "Please complete all required fields and check the highlighted values."
        );

        firstInvalid.focus();

        return false;
    }


    const tenure = Number(
        document.getElementById("Years_at_Company").value
    );

    const roleYears = Number(
        document.getElementById("Years_in_Current_Role").value
    );

    const promotionYears = Number(
        document.getElementById("Years_since_Promotion").value
    );


    if (roleYears > tenure) {

        showFormError(
            "Years in Current Role cannot be greater than Years at Company."
        );

        document.getElementById("Years_in_Current_Role").focus();

        return false;
    }


    if (promotionYears > tenure) {

        showFormError(
            "Years Since Promotion cannot be greater than Years at Company."
        );

        document.getElementById("Years_since_Promotion").focus();

        return false;
    }


    return true;
}


// =========================================================
// LOAD SAMPLE EMPLOYEE
// =========================================================

function loadSampleEmployee() {

    const sample = {

        Age: 29,
        Gender: "Male",
        Education_Level: "Bachelor",
        Job_Level: 2,
        Department: "IT",

        Years_at_Company: 4,
        Years_in_Current_Role: 2,
        Years_since_Promotion: 1,

        Previous_Companies: 2,
        Salary: 55000,

        Monthly_Hours: 180,
        Job_Satisfaction: 4,
        Performance_Score: 4,

        Overtime: "No",
        Work_Life_Balance: 3,

        Distance_From_Home: 10,
        Training_Hours: 20,
        Projects_Completed: 5

    };


    Object.entries(sample).forEach(([field, value]) => {

        const element = document.getElementById(field);

        if (!element) return;


        if (element.tagName === "SELECT") {

            const matchingOption = Array.from(
                element.options
            ).find(option => option.value === String(value));


            if (matchingOption) {

                element.value = matchingOption.value;

            } else {

                const preferred = Array.from(
                    element.options
                ).find(option =>
                    option.value.toLowerCase().includes(
                        String(value).toLowerCase()
                    )
                );

                element.value = preferred
                    ? preferred.value
                    : (
                        element.options.length > 1
                            ? element.options[1].value
                            : ""
                    );
            }

        } else {

            element.value = String(value);

        }

    });


    requiredFields.forEach(field => {
        field.classList.remove("invalid");
    });

    clearFormMessage();

    updateProgress();

    showToast(
        "Sample employee details loaded. You can edit them before predicting."
    );
}


// =========================================================
// RESET FORM
// =========================================================

function resetForm() {

    form.reset();

    requiredFields.forEach(field => {
        field.classList.remove("invalid");
    });

    clearFormMessage();

    results.classList.add("hidden");

    loading.classList.add("hidden");

    updateProgress();

    showToast("Form has been reset.");
}


// =========================================================
// UPDATE VOTING ANALYTICS
// =========================================================

function updateVotingAnalytics(data) {

    const leaveVotes = Number(data.yes_count) || 0;
    const stayVotes = Number(data.no_count) || 0;

    const totalVotes = leaveVotes + stayVotes;

    const agreement = totalVotes
        ? (
            Math.max(leaveVotes, stayVotes) /
            totalVotes
        ) * 100
        : 0;

    document.getElementById(
        "analytics-agreement"
    ).textContent = `${Math.round(agreement)}%`;


    const models = data.models || {};
    const confidences = data.model_confidences || {};

    const totalModels = Object.keys(models).length;
    const scoredModels = Object.keys(confidences).length;

    document.getElementById(
        "confidence-coverage"
    ).textContent = `${scoredModels} / ${totalModels}`;

    document.getElementById(
        "confidence-coverage-detail"
    ).textContent = "Models providing probability scores";


    const stayModels = [];
    const leaveModels = [];

    Object.entries(confidences).forEach(
        ([modelName, confidence]) => {

            const prediction = Number(models[modelName]);
            const score = Number(confidence);

            if (!Number.isFinite(score)) return;

            if (prediction === 0) {

                stayModels.push({
                    name: modelName,
                    confidence: score
                });

            }

            if (prediction === 1) {

                leaveModels.push({
                    name: modelName,
                    confidence: score
                });

            }

        }
    );


    const highestStay = stayModels.length
        ? stayModels.reduce((best, current) =>
            current.confidence > best.confidence
                ? current
                : best
        )
        : null;


    const highestLeave = leaveModels.length
        ? leaveModels.reduce((best, current) =>
            current.confidence > best.confidence
                ? current
                : best
        )
        : null;


    const stayConfidenceElement = document.getElementById(
        "highest-stay-confidence"
    );

    const stayModelElement = document.getElementById(
        "highest-stay-model"
    );

    stayConfidenceElement.textContent = highestStay
        ? `${highestStay.confidence.toFixed(2)}%`
        : "N/A";

    stayModelElement.textContent = highestStay
        ? highestStay.name
        : "No stay confidence available";

    stayConfidenceElement.style.color = "#319DB2";


    const leaveConfidenceElement = document.getElementById(
        "highest-leave-confidence"
    );

    const leaveModelElement = document.getElementById(
        "highest-leave-model"
    );

    leaveConfidenceElement.textContent = highestLeave
        ? `${highestLeave.confidence.toFixed(2)}%`
        : "N/A";

    leaveModelElement.textContent = highestLeave
        ? highestLeave.name
        : "No leave confidence available";

    leaveConfidenceElement.style.color = "#C65C58";


    const leaveShare = totalVotes
        ? (leaveVotes / totalVotes) * 100
        : 0;

    const stayShare = totalVotes
        ? (stayVotes / totalVotes) * 100
        : 0;

    document.getElementById(
        "distribution-leave"
    ).style.width = `${leaveShare}%`;

    document.getElementById(
        "distribution-stay"
    ).style.width = `${stayShare}%`;

    document.getElementById(
        "distribution-summary"
    ).textContent =
        `${leaveVotes} Leave · ${stayVotes} Stay`;
}


// =========================================================
// DISPLAY INDIVIDUAL MODEL RESULTS
// =========================================================

function displayModelResults(models) {

    const modelContainer = document.getElementById(
        "model-results"
    );

    modelContainer.replaceChildren();

    Object.entries(models || {}).forEach(
        ([modelName, prediction]) => {

            const isModelLeaving = Number(prediction) === 1;

            const card = document.createElement("article");

            card.className = "model-card";

            const heading = document.createElement("h4");

            heading.textContent = modelName;

            const label = document.createElement("span");

            label.className =
                `model-prediction ${
                    isModelLeaving ? "leave" : "stay"
                }`;

            label.textContent = isModelLeaving
                ? "Likely to Leave"
                : "Likely to Stay";

            card.append(heading, label);

            modelContainer.appendChild(card);

        }
    );

}


// =========================================================
// SHAP EXPLANATION
// =========================================================

function displayShapExplanation(shapData) {

    const summary = document.getElementById("shap-summary");

    const featureList = document.getElementById(
        "shap-feature-list"
    );

    featureList.replaceChildren();


    // Check whether SHAP explanation is available.

    if (
        !shapData ||
        shapData.status !== "success" ||
        !Array.isArray(shapData.top_features) ||
        shapData.top_features.length === 0
    ) {

        summary.textContent =
            "SHAP explanation is currently unavailable for this prediction.";

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "shap-empty";

        emptyMessage.textContent =
            shapData?.message ||
            "No feature contribution data was returned by the API.";

        featureList.appendChild(emptyMessage);

        return;
    }


    // Explain which model generated the SHAP values.

    const modelName =
        shapData.explained_model || "Random Forest";

    const explainedClass =
        shapData.explained_class || "Likely to Leave";

    summary.textContent =
        `This explanation is generated by ${modelName} for the ${explainedClass} class. ` +
        "The values show how individual features influence that model's output.";


    // Find maximum absolute SHAP value for bar scaling.

    const validFeatures = shapData.top_features.filter(feature =>
        Number.isFinite(Number(feature.shap_value))
    );

    if (validFeatures.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.className = "shap-empty";

        emptyMessage.textContent =
            "No valid SHAP feature values were returned.";

        featureList.appendChild(emptyMessage);

        return;
    }


    const maxValue = Math.max(
        ...validFeatures.map(feature =>
            Math.abs(Number(feature.shap_value))
        ),
        0.000001
    );


    // Render each feature contribution.

    validFeatures.forEach(feature => {

        const value = Number(feature.shap_value);

        const featureName = feature.feature || "Unknown feature";

        const isPositive = value > 0;
        const isNegative = value < 0;

        const direction = isPositive
            ? "positive"
            : isNegative
                ? "negative"
                : "neutral";

        const impactText = isPositive
            ? "Pushes towards Leave"
            : isNegative
                ? "Pushes towards Stay"
                : "Neutral contribution";


        const percentage =
            (Math.abs(value) / maxValue) * 100;


        // Feature card.

        const card = document.createElement("article");

        card.className = "shap-feature";


        // Feature name and SHAP value.

        const top = document.createElement("div");

        top.className = "shap-feature-top";


        const name = document.createElement("span");

        name.className = "shap-feature-name";

        name.textContent = featureName;


        const valueElement = document.createElement("span");

        valueElement.className = "shap-feature-value";

        valueElement.textContent =
            `${value > 0 ? "+" : ""}${value.toFixed(5)}`;


        top.append(name, valueElement);


        // Contribution bar.

        const track = document.createElement("div");

        track.className = "shap-bar-track";


        const bar = document.createElement("div");

        bar.className = `shap-bar ${direction}`;

        bar.style.width = `${percentage}%`;

        track.appendChild(bar);


        // Impact label.

        const impact = document.createElement("small");

        impact.className = `shap-impact ${direction}`;

        impact.textContent = impactText;


        card.append(top, track, impact);

        featureList.appendChild(card);

    });

}


// =========================================================
// DISPLAY FINAL PREDICTION RESULTS
// =========================================================

function displayResults(data) {

    const finalResult = document.getElementById(
        "final-result"
    );

    const predictionText = document.getElementById(
        "prediction-result"
    );

    const description = document.getElementById(
        "prediction-description"
    );

    const isLeaving = Number(data.prediction) === 1;


    predictionText.textContent = data.result;

    description.textContent = isLeaving

        ? "The majority of models predict that this employee may be likely to leave."

        : "The majority of models predict that this employee may be likely to stay.";


    document.getElementById(
        "result-symbol"
    ).textContent = isLeaving ? "!" : "✓";


    finalResult.classList.remove("leave", "stay");

    finalResult.classList.add(
        isLeaving ? "leave" : "stay"
    );


    // Vote counts.

    document.getElementById(
        "yes-count"
    ).textContent = data.yes_count;

    document.getElementById(
        "no-count"
    ).textContent = data.no_count;


    // Voting analytics.

    updateVotingAnalytics(data);


    // Individual model predictions.

    displayModelResults(data.models);


    // SHAP feature explanation.

    displayShapExplanation(data.shap_explanation);


    // Show results.

    results.classList.remove("hidden");

    results.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// =========================================================
// FORM INPUT EVENTS
// =========================================================

form.addEventListener("input", event => {

    if (event.target.matches("input, select")) {

        event.target.classList.remove("invalid");

        updateProgress();

        if (formMessage.classList.contains("error")) {
            clearFormMessage();
        }

    }

});


form.addEventListener("change", updateProgress);

sampleButton.addEventListener(
    "click",
    loadSampleEmployee
);

resetButton.addEventListener(
    "click",
    resetForm
);


form.addEventListener("reset", () => {

    window.setTimeout(() => {

        requiredFields.forEach(field => {
            field.classList.remove("invalid");
        });

        clearFormMessage();

        updateProgress();

    }, 0);

});


// =========================================================
// PREDICTION SUBMISSION
// =========================================================

form.addEventListener("submit", async event => {

    event.preventDefault();

    if (!validateForm()) return;

    results.classList.add("hidden");

    loading.classList.remove("hidden");

    predictButton.disabled = true;

    predictButton.querySelector(
        "span:first-child"
    ).textContent = "Analysing...";


    try {

        // Collect employee data.

        const employeeData = {};

        for (const [key, value] of new FormData(form).entries()) {

            const element = document.getElementById(key);

            employeeData[key] =
                element && element.type === "number"
                    ? Number(value)
                    : value;

        }


        // Send request to FastAPI.

        const response = await fetch(
            `${API_URL}/predict`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(employeeData)
            }
        );


        const data = await response.json();


        if (!response.ok) {

            throw new Error(
                data.detail ||
                data.message ||
                "Prediction request failed."
            );

        }


        if (data.status !== "success") {

            throw new Error(
                data.message ||
                "The prediction could not be completed."
            );

        }


        // Display results.

        displayResults(data);

        showToast("Prediction generated successfully.");


    } catch (error) {

        console.error("Prediction error:", error);

        showFormError(
            `Prediction failed: ${error.message}`
        );

        showToast(
            "Prediction failed. Please check the form and API connection."
        );


    } finally {

        loading.classList.add("hidden");

        predictButton.disabled = false;

        predictButton.querySelector(
            "span:first-child"
        ).textContent = "Predict Attrition";

    }

});


// =========================================================
// INITIALIZE APPLICATION
// =========================================================

document.addEventListener("DOMContentLoaded", async () => {

    updateProgress();

    await Promise.allSettled([
        checkAPI(),
        loadCategories()
    ]);

});