
const form = document.getElementById("predictionForm");
const loading = document.getElementById("loading");
const resultSection = document.getElementById("resultSection");
const finalResult = document.getElementById("finalResult");
const finalResultText = document.getElementById("finalResultText");
const yesCount = document.getElementById("yesCount");
const noCount = document.getElementById("noCount");
const modelResults = document.getElementById("modelResults");
const predictButton = document.getElementById("predictButton");
const apiStatus = document.getElementById("apiStatus");

const numericFields = [
    "Age",
    "Job_Level",
    "Years_at_Company",
    "Years_in_Current_Role",
    "Years_since_Promotion",
    "Monthly_Hours",
    "Job_Satisfaction",
    "Performance_Score",
    "Work_Life_Balance",
    "Distance_From_Home",
    "Previous_Companies",
    "Training_Hours",
    "Projects_Completed",
    "Salary"
];

const categoryFields = [
    "Gender",
    "Education_Level",
    "Department",
    "Overtime"
];

function fillSelect(id, values) {
    const select = document.getElementById(id);
    const firstOption = select.options[0];

    select.innerHTML = "";
    select.appendChild(firstOption);

    values.forEach(value => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value;
        select.appendChild(option);
    });
}

async function loadCategories() {
    const response = await fetch("/categories");

    if (!response.ok) {
        throw new Error("Could not load employee categories.");
    }

    const data = await response.json();

    categoryFields.forEach(field => {
        if (!Array.isArray(data[field]) || data[field].length === 0) {
            throw new Error(`No category values received for ${field}.`);
        }

        fillSelect(field, data[field]);
    });
}

async function checkAPI() {
    try {
        const response = await fetch("/health");

        if (!response.ok) {
            throw new Error("API health check failed.");
        }

        const data = await response.json();

        apiStatus.textContent = data.status || "Connected";
        return true;

    } catch (error) {
        apiStatus.textContent = "Disconnected";
        console.error(error);
        return false;
    }
}

function collectEmployeeData() {
    const data = {};

    numericFields.forEach(field => {
        const input = document.getElementById(field);

        if (input.value.trim() === "") {
            throw new Error(`Please enter ${field.replaceAll("_", " ")}.`);
        }

        data[field] = Number(input.value);

        if (!Number.isFinite(data[field])) {
            throw new Error(`Please enter a valid number for ${field}.`);
        }
    });

    categoryFields.forEach(field => {
        const value = document.getElementById(field).value;

        if (!value) {
            throw new Error(`Please select ${field.replaceAll("_", " ")}.`);
        }

        data[field] = value;
    });

    return data;
}

async function predictEmployee(employeeData) {
    const response = await fetch("/predict", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(employeeData)
    });

    const data = await response.json();

    if (!response.ok || data.status === "error") {
        throw new Error(data.detail || data.message || "Prediction failed.");
    }

    return data;
}

function displayFinalResult(data) {
    const isLeaving = Number(data.prediction) === 1;

    finalResult.classList.remove("leave", "stay");
    finalResult.classList.add(isLeaving ? "leave" : "stay");

    finalResultText.textContent = isLeaving
        ? "Likely to Leave"
        : "Likely to Stay";
}

function displayCounts(data) {
    yesCount.textContent = data.yes_count ?? 0;
    noCount.textContent = data.no_count ?? 0;
}

function displayModelResults(models) {
    modelResults.innerHTML = "";

    Object.entries(models).forEach(([modelName, prediction]) => {
        const isLeaving = Number(prediction) === 1;

        const card = document.createElement("div");
        card.className = "model-card";

        const heading = document.createElement("h4");
        heading.textContent = modelName
            .replaceAll("_", " ")
            .replace(/\b\w/g, char => char.toUpperCase());

        const result = document.createElement("span");
        result.className = `model-prediction ${isLeaving ? "leave" : "stay"}`;
        result.textContent = isLeaving ? "LEAVE" : "STAY";

        card.appendChild(heading);
        card.appendChild(result);
        modelResults.appendChild(card);
    });
}

function displayResult(data) {
    displayFinalResult(data);
    displayCounts(data);
    displayModelResults(data.models);

    resultSection.classList.remove("hidden");

    resultSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

form.addEventListener("submit", async event => {
    event.preventDefault();

    if (!form.reportValidity()) {
        return;
    }

    predictButton.disabled = true;
    loading.classList.remove("hidden");
    resultSection.classList.add("hidden");

    try {
        const employeeData = collectEmployeeData();
        const result = await predictEmployee(employeeData);

        displayResult(result);

    } catch (error) {
        console.error("Prediction error:", error);
        alert(error.message || "Something went wrong. Please try again.");

    } finally {
        loading.classList.add("hidden");
        predictButton.disabled = false;
    }
});

async function initializeApp() {
    predictButton.disabled = true;

    const connected = await checkAPI();

    if (!connected) {
        alert("API connection failed. Please check your FastAPI server.");
        return;
    }

    try {
        await loadCategories();
        predictButton.disabled = false;
        console.log("PeopleAI frontend initialized successfully.");

    } catch (error) {
        console.error(error);
        alert("Could not initialize employee categories: " + error.message);
    }
}

initializeApp();
