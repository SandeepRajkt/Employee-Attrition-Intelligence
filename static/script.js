
const API_URL = "";

const form = document.getElementById("prediction-form");
const loading = document.getElementById("loading");
const results = document.getElementById("prediction-results");
const predictButton = document.getElementById("predict-button");


// Check API status
async function checkAPI() {
    const statusText = document.getElementById("api-status");
    const statusDot = document.getElementById("status-dot");

    try {
        const response = await fetch(`${API_URL}/health`);

        if (!response.ok) {
            throw new Error("API unavailable");
        }

        statusText.textContent = "API Connected";
        statusDot.style.background = "#35B88C";

    } catch (error) {
        statusText.textContent = "API Disconnected";
        statusDot.style.background = "#C65C58";
    }
}


// Load dropdown categories
async function loadCategories() {
    try {
        const response = await fetch(`${API_URL}/categories`);

        if (!response.ok) {
            throw new Error("Unable to load categories");
        }

        const categories = await response.json();

        const dropdownFields = [
            "Gender",
            "Education_Level",
            "Department",
            "Overtime"
        ];

        dropdownFields.forEach(field => {

            const dropdown = document.getElementById(field);

            if (!dropdown || !categories[field]) {
                return;
            }

            categories[field].forEach(value => {
                const option = document.createElement("option");

                option.value = value;
                option.textContent = value;

                dropdown.appendChild(option);
            });

        });

    } catch (error) {
        console.error("Category loading error:", error);
        alert("Unable to load dropdown values. Please check the API.");
    }
}


// Display prediction results
function displayResults(data) {

    const finalResult = document.getElementById("final-result");
    const predictionText = document.getElementById("prediction-result");
    const description = document.getElementById("prediction-description");

    const isLeaving = Number(data.prediction) === 1;

    predictionText.textContent = data.result;

    description.textContent = isLeaving
        ? "The majority of models predict that this employee is likely to leave."
        : "The majority of models predict that this employee is likely to stay.";

    finalResult.classList.remove("leave", "stay");
    finalResult.classList.add(isLeaving ? "leave" : "stay");

    document.getElementById("yes-count").textContent = data.yes_count;
    document.getElementById("no-count").textContent = data.no_count;

    // Individual model results
    const modelContainer = document.getElementById("model-results");

    modelContainer.innerHTML = "";

    Object.entries(data.models).forEach(([modelName, prediction]) => {

        const modelCard = document.createElement("div");
        modelCard.className = "model-card";

        const predictionLabel = Number(prediction) === 1
            ? "Likely to Leave"
            : "Likely to Stay";

        const predictionClass = Number(prediction) === 1
            ? "leave"
            : "stay";

        modelCard.innerHTML = `
            <h4>${modelName}</h4>
            <span class="model-prediction ${predictionClass}">
                ${predictionLabel}
            </span>
        `;

        modelContainer.appendChild(modelCard);

    });

    results.classList.remove("hidden");

    results.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// Submit employee details
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    results.classList.add("hidden");
    loading.classList.remove("hidden");

    predictButton.disabled = true;
    predictButton.textContent = "Analysing...";

    try {

        const formData = new FormData(form);
        const employeeData = {};

        for (const [key, value] of formData.entries()) {

            const element = document.getElementById(key);

            if (element && element.type === "number") {
                employeeData[key] = Number(value);
            } else {
                employeeData[key] = value;
            }

        }

        const response = await fetch(`${API_URL}/predict`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(employeeData)

        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Prediction failed");
        }

        if (data.status !== "success") {
            throw new Error("Unexpected prediction response");
        }

        displayResults(data);

    } catch (error) {

        console.error("Prediction error:", error);

        alert(`Prediction failed: ${error.message}`);

    } finally {

        loading.classList.add("hidden");

        predictButton.disabled = false;
        predictButton.innerHTML = 'Predict Attrition <span>→</span>';

    }

});


// Initialize application
document.addEventListener("DOMContentLoaded", function() {

    checkAPI();
    loadCategories();

});
