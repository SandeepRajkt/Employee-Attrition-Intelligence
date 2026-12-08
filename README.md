# Employee Attrition Intelligence Platform

An end-to-end **HR Analytics and Employee Attrition Prediction Platform** that combines Machine Learning, Explainable AI (SHAP), Power BI dashboards, and FastAPI to help organizations understand employee attrition patterns and identify employees at risk of leaving.

## 🚀 Project Overview

Employee attrition is a major challenge for organizations because it affects workforce stability, recruitment costs, and productivity.

This project develops an intelligent analytics platform that analyzes employee data, predicts attrition risk, explains important prediction factors, and presents actionable insights through an interactive Power BI dashboard and web application.

## 🎯 Project Objectives

- Analyze employee workforce data and identify attrition patterns.
- Perform data cleaning, preprocessing, and exploratory data analysis.
- Build and evaluate multiple Machine Learning classification models.
- Predict employee attrition using trained models.
- Explain model predictions using SHAP.
- Develop interactive HR analytics dashboards using Power BI.
- Deploy the prediction model through a FastAPI web application.

## 📊 Dataset Information

- **Dataset:** Employee Analytics Dataset
- **Records:** 100,000
- **Features:** 18
- **Target Variable:** Attrition

The dataset contains employee-related information used to analyze workforce characteristics and predict employee attrition.

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Programming | Python |
| Data Analysis | Pandas, NumPy |
| Data Visualization | Matplotlib, Seaborn |
| Machine Learning | Scikit-learn |
| Explainable AI | SHAP |
| Business Intelligence | Power BI |
| API Development | FastAPI |
| Frontend | HTML, CSS, JavaScript |
| Development Tools | Jupyter Notebook, VS Code, Git, GitHub |

## ⚙️ Project Workflow

1. Data collection and understanding
2. Data cleaning and preprocessing
3. Exploratory Data Analysis (EDA)
4. Feature preparation and model training
5. Model evaluation and comparison
6. SHAP-based model explainability
7. Power BI dashboard development
8. FastAPI integration
9. Interactive web application development

## 🤖 Machine Learning Models

The following classification algorithms were implemented and evaluated:

- Logistic Regression
- K-Nearest Neighbors (KNN)
- Decision Tree
- Random Forest
- Support Vector Classifier (SVC)

### Model Performance

| Model | Accuracy |
|---|---:|
| Logistic Regression | 65.66% |
| KNN | 58.00% |
| Decision Tree | 56.16% |
| Random Forest | 65.03% |
| SVC | 65.63% |

*Note: Accuracy values are based on the model evaluation results obtained during this project.*

## 🔍 Explainable AI – SHAP

SHAP (SHapley Additive exPlanations) was implemented to understand how different employee attributes influence the model's predictions.

### Key Features

- Global feature importance analysis
- Individual employee prediction explanations
- Identification of important attrition drivers
- Improved transparency of Machine Learning predictions

### Important Features Identified

- Overtime
- Monthly Hours
- Distance From Home

## 📈 Power BI Dashboard

The interactive Power BI report contains five analytical pages.

### 1. HR Workforce Overview

Provides an overall view of workforce distribution and key HR metrics.

![HR Workforce Overview](Screenshots/hr-workforce-overview.png)

### 2. Employee Analytics

Analyzes employee characteristics and workforce patterns.

![Employee Analytics](Screenshots/employee-analytics.png)

### 3. Employee Attrition Risk Analysis

Highlights employee attrition patterns and risk categories.

![Attrition Risk Analysis](Screenshots/attrition-risk-analysis.png)

### 4. Model Performance

Displays the performance comparison of the implemented Machine Learning models.

![Model Performance](Screenshots/model-performance.png)

### 5. SHAP Explainability

Presents the important factors influencing employee attrition predictions.

![SHAP Explainability](Screenshots/shap-explainability.png)

## 🌐 FastAPI Web Application

A web application was developed using FastAPI to integrate the trained Machine Learning models with an interactive frontend.

### Application Features

- Interactive homepage
- Employee information input
- Attrition prediction
- Prediction probability
- Risk classification
- API health monitoring
- Interactive API documentation

### Homepage

![Homepage](Screenshots/homepage.png)

### Prediction Result

![Prediction Result](Screenshots/prediction-result.png)

### API Integration

![API Integration](Screenshots/api-integration.png)

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Homepage |
| GET | `/health` | API health status |
| GET | `/categories` | Retrieve categorical options |
| POST | `/predict` | Predict employee attrition |
| GET | `/docs` | Interactive API documentation |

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
│   ├── hr-workforce-overview.png
│   ├── employee-analytics.png
│   ├── attrition-risk-analysis.png
│   ├── model-performance.png
│   ├── shap-explainability.png
│   ├── homepage.png
│   ├── prediction-result.png
│   └── api-integration.png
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
└── README.md
```

## 💻 Installation and Setup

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

**Windows:**

```bash
venv\Scripts\activate
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Add the Trained Model File

The trained model file `employee_models.pkl` is excluded from GitHub because of its large size.

Place the file in the project root directory, alongside `main.py`, before starting the application.

### 7. Run the FastAPI Application

```bash
python -m uvicorn main:app --reload
```

### 8. Access the Application

- **Web Application:** http://127.0.0.1:8000
- **API Documentation:** http://127.0.0.1:8000/docs
- **Health Check:** http://127.0.0.1:8000/health

## 💡 Key Highlights

- End-to-end HR analytics solution
- Multiple Machine Learning model implementations
- Employee attrition prediction
- SHAP-based explainable AI
- Interactive Power BI dashboards
- FastAPI-based model deployment
- User-friendly web interface

## 🔮 Future Enhancements

- Integration with live HR databases
- Advanced employee retention recommendations
- Automated HR reporting
- Model performance monitoring
- Cloud-based deployment

## 👨‍💻 Author

**Sandeep Raj KT**

B.Tech – Information Technology

- GitHub: [SandeepRajkt](https://github.com/SandeepRajkt)

---

⭐ If you find this project interesting, consider giving the repository a star!
