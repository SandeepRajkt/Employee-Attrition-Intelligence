# Employee Attrition Intelligence Platform

An end-to-end HR Analytics and Machine Learning project that combines employee data analysis, attrition prediction, explainable AI, interactive Power BI dashboards, and a FastAPI web application.

## 📌 Project Overview

The Employee Attrition Intelligence Platform helps HR teams understand workforce trends, identify employees at risk of leaving, and explore the factors influencing attrition predictions.

The project integrates:
- Exploratory Data Analysis (EDA)
- Data preprocessing and feature engineering
- Machine Learning classification
- Employee-level attrition prediction
- SHAP explainability
- Interactive Power BI dashboards
- FastAPI prediction application

## 🎯 Project Objectives

- Analyze employee workforce and attrition patterns.
- Identify important factors associated with employee attrition.
- Build and evaluate multiple machine learning classification models.
- Predict employee attrition using employee information.
- Explain model predictions using SHAP.
- Present HR insights through interactive Power BI dashboards.

## 📊 Dataset

- **Total records:** 100,000
- **Input features:** 18
- **Target variable:** `Attrition`

Features include:

`Age`, `Gender`, `Education_Level`, `Job_Level`, `Department`, `Years_at_Company`, `Years_in_Current_Role`, `Years_since_Promotion`, `Monthly_Hours`, `Job_Satisfaction`, `Performance_Score`, `Overtime`, `Work_Life_Balance`, `Distance_From_Home`, `Previous_Companies`, `Training_Hours`, `Projects_Completed`, and `Salary`.

Target interpretation:
- `0` – Stayed
- `1` – Left

## 🧹 Data Processing and Analysis

Python was used for data cleaning, preprocessing, exploratory analysis, and feature preparation.

Libraries:
- Pandas
- NumPy
- Matplotlib
- Seaborn
- Scikit-learn

## 🤖 Machine Learning Models

Five classification algorithms were developed and evaluated.

| Model | Accuracy |
|---|---:|
| Logistic Regression | 65.66% |
| K-Nearest Neighbors | 58.00% |
| Decision Tree | 56.16% |
| Random Forest | 65.03% |
| Support Vector Classifier | 65.63% |

Logistic Regression was selected for the prediction application based on the evaluation results, including its probability prediction capability.

**Note:** Model accuracy is approximately 66%, so predictions should be treated as decision-support information rather than definitive conclusions about employees.

## 🧠 Explainable AI – SHAP

SHAP (SHapley Additive exPlanations) was used to understand how individual features influence model predictions.

Key global features identified:
1. Overtime
2. Monthly Hours
3. Distance From Home

SHAP analysis includes:
- Global feature importance
- Individual employee prediction explanations
- Positive and negative feature contributions

SHAP explains the behavior of the trained model. It does not establish that a feature causes an employee to leave.

## 📈 Power BI Dashboard

The interactive HR Analytics dashboard contains five pages:

1. **HR Workforce Overview** – Overall workforce insights and key HR metrics.
2. **Employee Analytics** – Employee-level and workforce analysis.
3. **Employee Attrition Risk Analysis** – Attrition patterns and risk categories.
4. **Model Performance** – Comparison of machine learning model performance.
5. **Explainable AI – Attrition Drivers** – Global and individual SHAP explanations.

### Dashboard Screenshots

#### 1. HR Workforce Overview
![HR Workforce Overview](Screenshots/hr-workforce-overview.png)

#### 2. Employee Analytics
![Employee Analytics](Screenshots/employee-analytics.png)

#### 3. Employee Attrition Risk Analysis
![Attrition Risk Analysis](Screenshots/attrition-risk-analysis.png)

#### 4. Model Performance
![Model Performance](Screenshots/model-performance.png)

#### 5. Explainable AI – Attrition Drivers
![SHAP Explainability](Screenshots/shap-explainability.png)

## 🌐 FastAPI Web Application

A web application was developed using FastAPI to make employee attrition predictions.

### Features
- Employee information input form
- Machine learning-based attrition prediction
- Attrition probability display
- Risk category display
- API health status
- Interactive frontend

### Application Screenshots

#### Homepage
![Homepage](Screenshots/homepage.png)

#### Prediction Result
![Prediction Result](Screenshots/prediction-result.png)

#### API Integration
![API Integration](Screenshots/api-integration.png)

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Opens the web application |
| GET | `/health` | Checks API health |
| GET | `/categories` | Returns available input categories |
| POST | `/predict` | Predicts employee attrition |
| GET | `/docs` | Opens Swagger API documentation |

## 🛠️ Technologies Used

| Category | Tools |
|---|---|
| Programming | Python |
| Data Analysis | Pandas, NumPy |
| Visualization | Matplotlib, Seaborn |
| Machine Learning | Scikit-learn |
| Explainable AI | SHAP |
| Database / Querying | SQL |
| Business Intelligence | Power BI, DAX, Power Query |
| Backend | FastAPI |
| Frontend | HTML, CSS, JavaScript |
| Development | Jupyter Notebook, VS Code, Git, GitHub |

## 📁 Project Structure

```text
Employee-Attrition-Intelligence/
│
├── data/
│   └── Employee_Attrition_Predictions.csv
│
├── notebooks/
│   ├── Employee_Classification.ipynb
│   └── Scores.ipynb
│
├── powerbi/
│   └── HR_Analytics.pbix
│
├── shap/
│   ├── SHAP_Feature_Importance.csv
│   └── SHAP_Individual_Employee.csv
│
├── Screenshots/
│   ├── homepage.png
│   ├── prediction-result.png
│   ├── api-integration.png
│   ├── hr-workforce-overview.png
│   ├── employee-analytics.png
│   ├── attrition-risk-analysis.png
│   ├── model-performance.png
│   └── shap-explainability.png
│
├── static/
│   ├── script.js
│   └── style.css
│
├── templates/
│   └── index.html
│
├── main.py
├── Employee_Analytics_data.csv
├── requirements.txt
├── README.md
└── .gitignore
```

The trained model file `employee_models.pkl` is excluded from this repository because of its large size (approximately 283 MB). It must be placed in the project root before running the application.

## ⚙️ Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/SandeepRajkt/Employee-Attrition-Intelligence.git
cd Employee-Attrition-Intelligence
```

### 2. Create a virtual environment

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Add the trained model

Place `employee_models.pkl` in the project root, alongside `main.py`.

### 5. Start the FastAPI application

```bash
python -m uvicorn main:app --reload
```

### 6. Open the application

- Web application: http://127.0.0.1:8000
- API documentation: http://127.0.0.1:8000/docs
- Health check: http://127.0.0.1:8000/health

## 👨‍💻 Author

**Sandeep Raj KT**

B.Tech – Information Technology

- GitHub: [SandeepRajkt](https://github.com/SandeepRajkt)

---

⭐ If you find this project interesting, consider giving the repository a star!

**Disclaimer:** This project is developed for educational and analytical purposes. Attrition predictions should not be used as the sole basis for employment-related decisions.
