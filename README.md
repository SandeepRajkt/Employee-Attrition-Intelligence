# Employee Attrition Intelligence Platform

An end-to-end **HR Analytics and Employee Attrition Prediction Platform** that combines Machine Learning, Explainable AI (SHAP), Power BI dashboards, and FastAPI to help organizations analyze workforce trends and identify employees who may be at risk of leaving.

The platform integrates five Machine Learning classification models through a majority-voting mechanism and provides individual prediction insights, model confidence information, and SHAP-based explanations through an interactive web application.

---

## 🚀 Live Application

| Resource | Link |
|---|---|
| Web Application | [Live Application](https://employee-attrition-intelligence-351j.onrender.com/) |
| API Documentation | [Swagger UI](https://employee-attrition-intelligence-351j.onrender.com/docs) |
| API Health Check | [Health Endpoint](https://employee-attrition-intelligence-351j.onrender.com/health) |
| GitHub Repository | [Employee Attrition Intelligence](https://github.com/SandeepRajkt/Employee-Attrition-Intelligence) |
| Hugging Face Model | [Model Repository](https://huggingface.co/Sandeep-KT/employee-attrition-model) |

**Note:** The Hugging Face model repository is private and requires authorized access.

---

## 📌 Project Overview

Employee attrition is an important organizational challenge that can affect workforce stability, recruitment expenses, employee productivity, and overall business performance.

This project develops an integrated HR analytics platform that analyzes employee information, identifies workforce patterns, predicts employee attrition, and explains important factors influencing individual predictions.

The platform combines:

- Exploratory Data Analysis (EDA)
- Multiple Machine Learning classification algorithms
- Majority-voting ensemble prediction
- SHAP-based Explainable AI
- Interactive Power BI dashboards
- FastAPI-based prediction services
- Cloud deployment

The objective is to provide HR professionals and business stakeholders with additional analytical insights to support workforce planning and employee retention strategies.

---

## 🎯 Project Objectives

- Analyze employee workforce data and identify attrition patterns.
- Perform data cleaning, preprocessing, and exploratory data analysis.
- Develop and evaluate multiple Machine Learning classification models.
- Predict whether an employee is likely to stay or leave.
- Combine individual model predictions using majority voting.
- Explain prediction factors using SHAP.
- Develop interactive HR analytics dashboards using Power BI.
- Build a web application using FastAPI.
- Deploy the application and optimized ML model using cloud platforms.

---

## 📊 Dataset Information

| Attribute | Description |
|---|---|
| Dataset | Employee Analytics Dataset |
| Total Records | 100,000 |
| Input Features | 18 |
| Target Variable | Attrition |
| Problem Type | Binary Classification |

### Features Used

The dataset contains 18 employee-related input features:

| No. | Feature | Description |
|---:|---|---|
| 1 | Age | Employee age |
| 2 | Gender | Employee gender |
| 3 | Education_Level | Education qualification |
| 4 | Job_Level | Organizational job level |
| 5 | Department | Employee department |
| 6 | Years_at_Company | Total years at the company |
| 7 | Years_in_Current_Role | Experience in current role |
| 8 | Years_since_Promotion | Time since last promotion |
| 9 | Monthly_Hours | Monthly working hours |
| 10 | Job_Satisfaction | Employee job satisfaction |
| 11 | Performance_Score | Employee performance score |
| 12 | Overtime | Overtime status |
| 13 | Work_Life_Balance | Work-life balance score |
| 14 | Distance_From_Home | Distance from workplace |
| 15 | Previous_Companies | Number of previous companies |
| 16 | Training_Hours | Employee training hours |
| 17 | Projects_Completed | Number of completed projects |
| 18 | Salary | Employee salary |

The target variable, `Attrition`, represents whether an employee has left the organization.

---

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Data Analysis | Pandas, NumPy |
| Data Visualization | Matplotlib, Seaborn |
| Machine Learning | Scikit-learn |
| Explainable AI | SHAP |
| Business Intelligence | Power BI |
| Backend Development | FastAPI |
| Frontend Development | HTML, CSS, JavaScript |
| Model Serialization | Pickle |
| Model Hosting | Hugging Face Hub |
| Application Hosting | Render |
| Development Environment | Jupyter Notebook, VS Code |
| Version Control | Git, GitHub |

---

## ⚙️ Project Workflow

The complete project follows an end-to-end Machine Learning development workflow.

1. Dataset collection and understanding.
2. Data cleaning and preprocessing.
3. Exploratory Data Analysis (EDA).
4. Feature preparation and encoding.
5. Feature scaling.
6. Machine Learning model training.
7. Model evaluation and comparison.
8. Model optimization.
9. SHAP-based explainability integration.
10. Power BI dashboard development.
11. FastAPI backend development.
12. Interactive frontend integration.
13. Cloud deployment and testing.

---

## 🤖 Machine Learning Models

Five classification algorithms were implemented and evaluated to predict employee attrition.

### Models Implemented

1. **Logistic Regression** – A classification algorithm that estimates the probability of an employee leaving the organization.
2. **K-Nearest Neighbors (KNN)** – Predicts employee attrition based on similarities with nearby data points.
3. **Decision Tree** – Uses decision rules based on employee attributes to classify attrition.
4. **Random Forest** – Combines multiple decision trees to generate predictions.
5. **Support Vector Classifier (SVC)** – Uses a decision boundary to classify employee attrition.

### Model Performance

The following are the recorded model evaluation results.

| Model | Accuracy |
|---|---:|
| Logistic Regression | 65.66% |
| KNN | 58.00% |
| Decision Tree | 56.17% |
| Random Forest (Optimized) | 65.60% |
| SVC | 65.63% |

**Note:** These values represent the recorded evaluation results. The optimized Random Forest result corresponds to the optimized deployment model.

### Majority Voting Mechanism

The application combines predictions from all five classification models using majority voting.

Each model independently predicts one of two classes:

- `1` – Likely to Leave
- `0` – Not Likely to Leave

The final prediction is determined by the majority decision.

**Example:**

| Model | Prediction |
|---|---|
| Logistic Regression | Stay |
| KNN | Leave |
| Decision Tree | Leave |
| Random Forest | Stay |
| SVC | Leave |

**Final Result: Likely to Leave**

Three out of five models predict attrition, so the final result is Likely to Leave.

This approach combines multiple classifiers into a single prediction result.

---

## 🔍 Explainable AI – SHAP

SHAP (SHapley Additive exPlanations) is integrated into the application to improve the interpretability of Machine Learning predictions.

It helps explain how individual employee attributes influence the Random Forest model's prediction.

### SHAP Implementation

- Uses the trained Random Forest classifier.
- Explains the model output for the Likely to Leave class.
- Calculates the contribution of individual employee features.
- Identifies features pushing the prediction towards leaving or staying.
- Displays the most influential features for an individual employee.

### Important Features Identified

Some of the features highlighted in the SHAP analysis include:

- Overtime
- Monthly Hours
- Distance From Home
- Training Hours
- Years Since Promotion
- Age
- Work-Life Balance

### Understanding SHAP Values

| SHAP Value | Interpretation |
|---|---|
| Positive | Pushes the Random Forest prediction towards Likely to Leave |
| Negative | Pushes the Random Forest prediction towards Not Likely to Leave |
| Near Zero | Has relatively little influence on that individual prediction |

**Important:** SHAP explains the Random Forest model's output, not the final majority-voting result. SHAP values represent model contributions, not probabilities or proof of causation.

### SHAP Explanation Screenshot

![SHAP Explanation](Screenshots/SHAP%20Explanation%20Web.png)

---

## 📈 Power BI Dashboard

An interactive Power BI dashboard was developed to analyze workforce information and present important HR metrics.

The report contains five analytical pages.

### 1. HR Workforce Overview

Provides an overall view of workforce distribution and important HR metrics.

### 2. Employee Analytics

Analyzes employee characteristics, demographics, and workforce patterns.

### 3. Employee Attrition Risk Analysis

Highlights employee attrition patterns and risk-related workforce segments.

### 4. Model Performance

Displays the performance comparison of the implemented Machine Learning models.

### 5. SHAP Explainability

Presents important features influencing employee attrition predictions.

**Power BI Report:** `powerbi/HR_Analytics.pbix`

---

## 🌐 FastAPI Web Application

A web application was developed using FastAPI to integrate the trained Machine Learning models with an interactive frontend.

### Application Features

- Interactive homepage.
- Employee information input form.
- Employee attrition prediction.
- Final prediction result.
- Individual model predictions.
- Majority-voting mechanism.
- Model confidence information where supported.
- Highest-confidence model information.
- SHAP-based feature explanations.
- API health monitoring.
- Interactive Swagger API documentation.

### Application Screenshots

**1. Homepage**

![Application Homepage](Screenshots/Homepage%20(2).png)

**2. Homepage – Employee Input Interface**

![Employee Input Interface](Screenshots/Homepage2.png)

**3. Prediction Result**

![Prediction Result](Screenshots/prediction-result.png)

**4. SHAP Explanation**

![SHAP Explanation](Screenshots/SHAP%20Explanation%20Web.png)

**5. Swagger API Documentation**

![Swagger API Documentation](Screenshots/Swagger%20API.png)

---

## 🔗 API Endpoints

The FastAPI application provides the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Displays the application homepage |
| GET | `/health` | Returns API health status |
| GET | `/categories` | Retrieves categorical input options |
| POST | `/predict` | Predicts employee attrition |
| GET | `/docs` | Opens interactive Swagger documentation |

### Prediction API Response

The `/predict` endpoint provides:

- Final attrition prediction.
- Prediction result.
- Number of models predicting each class.
- Individual model predictions.
- Model confidence information where supported.
- Highest-confidence model details.
- SHAP explanation when available.

### Example Response

```json
{
  "status": "success",
  "prediction": 1,
  "result": "Likely to Leave",
  "yes_count": 4,
  "no_count": 1,
  "models": {
    "Logistic Regression": 1,
    "KNN": 0,
    "Decision Tree": 1,
    "Random Forest": 1,
    "SVC": 1
  }
}
```

*The response above is an illustrative example of the prediction structure.*

---

## ☁️ Deployment Architecture

The application uses a cloud-based deployment architecture.

| Component | Platform |
|---|---|
| Web Application and API | Render |
| Optimized ML Model Hosting | Hugging Face Hub |
| Source Code Management | GitHub |

### Model Optimization

The original trained model bundle was approximately 283 MB.

To support deployment within available resource limits, the Random Forest model was optimized by reducing its complexity.

The optimized model bundle is approximately 26.87 MB.

The optimized bundle retains the five classification models and the required preprocessing components.

### Deployment Workflow

1. The application is deployed on Render.
2. The optimized model bundle is hosted on Hugging Face Hub.
3. The application downloads the model bundle using authorized Hugging Face access.
4. Employee information is submitted through the web interface.
5. The five classification models generate individual predictions.
6. Majority voting determines the final attrition result.
7. SHAP generates an explanation using the Random Forest model.
8. The results are returned to the frontend and displayed to the user.

---

## 📁 Project Structure

The main project files and folders are organized as follows:

```text
Employee-Attrition-Intelligence/
│
├── data/
│   └── Employee_Attrition_Predictions.csv
│
├── deployment/
│   └── employee_models.pkl
│
├── notebooks/
│   ├── Employee_Classification.ipynb
│   ├── Scores.ipynb
│   ├── employee_attrition_predictions.csv
│   └── random_forest_small.pkl
│
├── powerbi/
│   └── HR_Analytics.pbix
│
├── shap/
│   ├── SHAP_Feature_Importance.csv
│   └── SHAP_Individual_Employee.csv
│
├── Screenshots/
│   ├── Homepage (2).png
│   ├── Homepage2.png
│   ├── prediction-result.png
│   ├── SHAP Explanation Web.png
│   └── Swagger API.png
│
├── static/
│   ├── style.css
│   └── script.js
│
├── templates/
│   └── index.html
│
├── main.py
├── requirements.txt
├── Employee_Analytics_data.csv
├── EMPLOYEE ATTRITION INTELLIGENCE.docx
└── README.md
```

---

## 💻 Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/SandeepRajkt/Employee-Attrition-Intelligence.git
```

### 2. Navigate to the Project Directory

```bash
cd Employee-Attrition-Intelligence
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

### 4. Activate the Virtual Environment

**Windows PowerShell:**

```powershell
venv\Scripts\Activate.ps1
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Configure Hugging Face Access

The optimized model bundle is hosted in a private Hugging Face repository.

Configure an authorized Hugging Face access token before starting the application.

**Windows PowerShell:**

```powershell
$env:HF_TOKEN="your_hugging_face_token"
```

Do not commit your Hugging Face token or other credentials to GitHub.

### 7. Run the FastAPI Application

```bash
python -m uvicorn main:app --reload
```

### 8. Access the Application

| Resource | Local URL |
|---|---|
| Web Application | http://127.0.0.1:8000 |
| API Documentation | http://127.0.0.1:8000/docs |
| Health Check | http://127.0.0.1:8000/health |

---

## 💡 Key Highlights

- End-to-end HR analytics and employee attrition prediction platform.
- Analysis of 100,000 employee records.
- 18 employee input features.
- Five Machine Learning classification algorithms.
- Optimized Random Forest model.
- Majority-voting ensemble prediction.
- SHAP-based Explainable AI integration.
- Individual employee prediction explanations.
- Model confidence reporting.
- Five-page interactive Power BI dashboard.
- FastAPI-based prediction service.
- HTML, CSS, and JavaScript frontend.
- Cloud-hosted optimized ML model.
- Live application deployment.

---

## ⚠️ Limitations and Responsible Use

- Model predictions depend on the quality and representativeness of the training dataset.
- Model accuracy does not guarantee correct predictions for every employee.
- SHAP explanations describe model behavior and should not be interpreted as proof of causation.
- Model confidence values are not guaranteed to represent calibrated probabilities.
- Employee attrition predictions should be used only as decision-support information.
- HR decisions must involve appropriate human review and organizational context.

The platform should not be used as the sole basis for employment, promotion, termination, or other consequential decisions.

---

## 🔮 Future Enhancements

- Integration with live HR databases.
- Advanced employee retention recommendations.
- Automated HR reporting.
- Model performance monitoring.
- Periodic model retraining.
- Enhanced explainability and model comparison.
- Additional workforce analytics.
- Improved prediction monitoring and evaluation.

---

## 👨‍💻 Author

**Sandeep Raj KT**

B.Tech – Information Technology

- GitHub: [SandeepRajkt](https://github.com/SandeepRajkt)
- Project Repository: [Employee Attrition Intelligence](https://github.com/SandeepRajkt/Employee-Attrition-Intelligence)

---

⭐ If you find this project interesting, consider giving the repository a star!

**Built with Python, Machine Learning, Explainable AI, Power BI, and FastAPI.**