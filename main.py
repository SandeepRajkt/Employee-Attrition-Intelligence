
from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates
from pydantic import BaseModel

import joblib
import pandas as pd
import os

from huggingface_hub import hf_hub_download


# =========================================================
# PATHS AND CONFIGURATION
# =========================================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_REPO = "Sandeep-KT/employee-attrition-model"
MODEL_FILENAME = "employee_models_optimized.pkl"

TEMPLATE_DIR = os.path.join(BASE_DIR, "templates")
STATIC_DIR = os.path.join(BASE_DIR, "static")


# =========================================================
# APP
# =========================================================

app = FastAPI(
    title="Employee Attrition Intelligence",
    description="AI-Powered Employee Attrition Prediction System",
    version="1.0.0"
)


# =========================================================
# MODEL VARIABLES
# =========================================================

model_data = None

model_log = None
model_knn = None
model_tree = None
model_ran = None
model_svc = None

sc = None

l1 = None
l2 = None
l3 = None
l4 = None

feature_columns = None


# =========================================================
# STATIC + TEMPLATE
# =========================================================

app.mount(
    "/static",
    StaticFiles(directory=STATIC_DIR),
    name="static"
)

templates = Jinja2Templates(
    directory=TEMPLATE_DIR
)


# =========================================================
# DOWNLOAD AND LOAD MODELS AT STARTUP
# =========================================================

@app.on_event("startup")
async def load_employee_models():

    global model_data
    global model_log, model_knn, model_tree
    global model_ran, model_svc
    global sc
    global l1, l2, l3, l4
    global feature_columns

    print("======================================")
    print("Starting Employee Attrition Intelligence")
    print("Downloading employee model...")
    print("======================================")

    HF_TOKEN = os.getenv("HF_TOKEN")

    if HF_TOKEN:

        MODEL_PATH = hf_hub_download(
            repo_id=MODEL_REPO,
            filename=MODEL_FILENAME,
            token=HF_TOKEN
        )

    else:

        MODEL_PATH = os.path.join(
            BASE_DIR,
            MODEL_FILENAME
        )

    if not os.path.exists(MODEL_PATH):

        raise FileNotFoundError(
            f"Employee model file not found: {MODEL_PATH}"
        )

    print("Loading optimized Joblib model bundle...")

    model_data = joblib.load(MODEL_PATH)

    # ---------------------------------------------
    # LOAD CLASSIFICATION MODELS
    # ---------------------------------------------

    model_log = model_data["logistic_regression"]
    model_knn = model_data["knn"]
    model_tree = model_data["decision_tree"]
    model_ran = model_data["random_forest"]
    model_svc = model_data["svc"]

    # ---------------------------------------------
    # LOAD PREPROCESSING COMPONENTS
    # ---------------------------------------------

    sc = model_data["scaler"]

    l1 = model_data["label_encoder_gender"]
    l2 = model_data["label_encoder_education"]
    l3 = model_data["label_encoder_department"]
    l4 = model_data["label_encoder_overtime"]

    # ---------------------------------------------
    # LOAD FEATURES
    # ---------------------------------------------

    feature_columns = model_data["feature_columns"]

    print("======================================")
    print("Employee models loaded successfully!")
    print("Number of features:", len(feature_columns))
    print("Random Forest trees:", len(model_ran.estimators_))
    print("======================================")


# =========================================================
# INPUT MODEL
# =========================================================

class EmployeeData(BaseModel):

    Age: float
    Gender: str
    Education_Level: str
    Job_Level: float
    Department: str
    Years_at_Company: float
    Years_in_Current_Role: float
    Years_since_Promotion: float
    Monthly_Hours: float
    Job_Satisfaction: float
    Performance_Score: float
    Overtime: str
    Work_Life_Balance: float
    Distance_From_Home: float
    Previous_Companies: float
    Training_Hours: float
    Projects_Completed: float
    Salary: float


# =========================================================
# HOME
# =========================================================

@app.get("/", response_class=HTMLResponse)
async def home(request: Request):

    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={}
    )


# =========================================================
# HEALTH
# =========================================================

@app.get("/health")
async def health():

    if model_data is None:

        return {
            "status": "Models are loading"
        }

    return {
        "status": "API is running",
        "models": [
            "Logistic Regression",
            "KNN",
            "Decision Tree",
            "Random Forest",
            "SVC"
        ],
        "features": len(feature_columns)
    }


# =========================================================
# CATEGORIES
# =========================================================

@app.get("/categories")
async def categories():

    if model_data is None:

        return {
            "status": "Models are loading"
        }

    return {
        "Gender": l1.classes_.tolist(),
        "Education_Level": l2.classes_.tolist(),
        "Department": l3.classes_.tolist(),
        "Overtime": l4.classes_.tolist()
    }


# =========================================================
# PREDICTION
# =========================================================

@app.post("/predict")
async def predict_employee(data: EmployeeData):

    if model_data is None:

        return {
            "status": "error",
            "message": "Models are not loaded yet."
        }

    try:

        input_data = data.model_dump()

        # ---------------------------------------------
        # LABEL ENCODING
        # ---------------------------------------------

        input_data["Gender"] = l1.transform(
            [input_data["Gender"]]
        )[0]

        input_data["Education_Level"] = l2.transform(
            [input_data["Education_Level"]]
        )[0]

        input_data["Department"] = l3.transform(
            [input_data["Department"]]
        )[0]

        input_data["Overtime"] = l4.transform(
            [input_data["Overtime"]]
        )[0]

        # ---------------------------------------------
        # DATAFRAME
        # ---------------------------------------------

        df = pd.DataFrame([input_data])

        # ---------------------------------------------
        # EXACT FEATURE ORDER
        # ---------------------------------------------

        df = df[feature_columns]

        # ---------------------------------------------
        # SCALING
        # ---------------------------------------------

        df_scaled = sc.transform(df)

        # ---------------------------------------------
        # FIVE MODEL PREDICTIONS
        # ---------------------------------------------

        predictions = {

            "Logistic Regression":
                int(model_log.predict(df_scaled)[0]),

            "KNN":
                int(model_knn.predict(df_scaled)[0]),

            "Decision Tree":
                int(model_tree.predict(df_scaled)[0]),

            "Random Forest":
                int(model_ran.predict(df_scaled)[0]),

            "SVC":
                int(model_svc.predict(df_scaled)[0])
        }

        # ---------------------------------------------
        # MAJORITY VOTING
        # ---------------------------------------------

        yes_count = sum(
            value == 1
            for value in predictions.values()
        )

        no_count = sum(
            value == 0
            for value in predictions.values()
        )

        # ---------------------------------------------
        # FINAL RESULT
        # ---------------------------------------------

        if yes_count >= 3:

            final_prediction = 1
            final_result = "Likely to Leave"

        else:

            final_prediction = 0
            final_result = "Likely to Stay"

        # ---------------------------------------------
        # RESPONSE
        # ---------------------------------------------

        return {

            "status": "success",

            "prediction": final_prediction,

            "result": final_result,

            "yes_count": yes_count,

            "no_count": no_count,

            "models": predictions
        }

    except Exception as e:

        return {
            "status": "error",
            "message": str(e)
        }
