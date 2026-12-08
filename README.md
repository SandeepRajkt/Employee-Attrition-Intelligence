# 🚀 Employee Attrition Intelligence

### AI-Powered HR Analytics & Employee Attrition Prediction Platform

An end-to-end HR analytics and machine learning project that analyzes employee workforce data, predicts employee attrition using multiple classification algorithms, and provides explainable insights through SHAP and interactive Power BI dashboards.

---

## 📌 Project Overview

Employee attrition is a major challenge for organizations. Understanding workforce patterns and identifying employees at risk of leaving can help HR teams make better retention and workforce planning decisions.

**Employee Attrition Intelligence** combines Machine Learning, Explainable AI, Power BI, and FastAPI to build an integrated employee analytics platform.

The project includes:
- Exploratory Data Analysis and data preparation.
- Employee attrition prediction using five ML algorithms.
- Majority voting-based prediction system.
- SHAP-based model explainability.
- Interactive HR Analytics dashboard using Power BI.
- FastAPI backend with a web-based prediction interface.

## 🎯 Project Objectives

- Analyze employee workforce information.
- Identify patterns associated with employee attrition.
- Build and evaluate multiple classification models.
- Predict employee attrition using majority voting.
- Explain model predictions using SHAP.
- Visualize HR metrics through Power BI.
- Integrate ML models into a web application using FastAPI.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Programming |
| Pandas & NumPy | Data manipulation |
| Matplotlib | Data visualization |
| Scikit-learn | Machine Learning |
| SHAP | Explainable AI |
| Power BI | HR Analytics dashboards |
| FastAPI | Backend development |
| HTML, CSS & JavaScript | Frontend development |
| Jupyter Notebook | Model development and analysis |
| Git & GitHub | Version control |

## 📊 Dataset Information

The machine learning dataset contains **100,000 employee records** and 18 input features.

Some important employee attributes include:

- Age and Gender
- Education Level
- Job Level and Department
- Years at Company
- Years in Current Role
- Years Since Promotion
- Monthly Working Hours
- Job Satisfaction
- Performance Score
- Overtime
- Work-Life Balance
- Distance From Home
- Previous Companies
- Training Hours
- Projects Completed
- Salary

**Target Variable:** `Attrition`

- `0` – Employee stayed
- `1` – Employee left

## 🤖 Machine Learning Models

Five classification algorithms were implemented and evaluated.

| Algorithm | Accuracy |
|---|---:|
| Logistic Regression | 65.66% |
| K-Nearest Neighbors | 58.00% |
| Decision Tree | 56.16% |
| Random Forest | 65.03% |
| Support Vector Classifier | 65.63% |

### Majority Voting Mechanism

Each model generates an individual prediction.

The final prediction is determined by majority voting:

- Three or more votes for attrition → Likely to Leave.
- Otherwise → Likely to Stay.

The system also displays individual model predictions for comparison.

*Note: Accuracy is one evaluation metric and does not represent the probability that an individual prediction is correct.*

## 🧠 Explainable AI – SHAP

SHAP (SHapley Additive exPlanations) is used to understand how features influence machine learning predictions.

The project includes:

- Global Feature Importance.
- Individual Employee SHAP Analysis.
- Identification of important attrition-related features.
- Visual interpretation of model predictions.

The analysis highlights factors such as Overtime, Monthly Hours, and Distance From Home.

## 📈 Power BI – HR Analytics Dashboard

The Power BI report contains five analytical pages:

1. **HR Workforce Overview** – Overall workforce insights and key HR metrics.
2. **Employee Analytics** – Employee demographic and workforce analysis.
3. **Employee Attrition Risk Analysis** – Attrition patterns and risk analysis.
4. **Model Performance** – Comparison of machine learning algorithms.
5. **Explainable AI – Attrition Drivers** – Global and individual SHAP insights.

## 🌐 Web Application – FastAPI

The project integrates the trained machine learning models with a FastAPI backend and an interactive frontend.

### Key Features

- Employee information input form.
- Dynamic categorical dropdowns.
- API health monitoring.
- Five individual ML model predictions.
- Majority voting mechanism.
- Final attrition prediction.
- Interactive prediction results.

### API Endpoints

| Endpoint | Method | Purpose |
|---|---|---|
| `/` | GET | Web application |
| `/health` | GET | API health status |
| `/categories` | GET | Retrieve categorical values |
| `/predict` | POST | Generate attrition predictions |
| `/docs` | GET | Interactive API documentation |

## 📁 Project Structure

```text
Employee-Attrition-Intelligence/
│
├── main.py
├── requirements.txt
├── README.md
├── .gitignore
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
├── static/
│   ├── style.css
│   └── script.js
│
├── templates/
│   └── index.html
│
├── Screenshots/
│   ├── dashboard.png
│   └── prediction-result.png
│
└── Employee_Analytics_data.csv
```

## 🖥️ Application Screenshots

### HR Analytics Dashboard

![HR Analytics Dashboard](Screenshots/dashboard.png)

### Employee Attrition Prediction

![Employee Attrition Prediction](Screenshots/prediction-result.png)

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/SandeepRajkt/Employee-Attrition-Intelligence.git
```

### 2. Navigate to the project directory

```bash
cd Employee-Attrition-Intelligence
```

### 3. Install dependencies

```bash
python -m pip install -r requirements.txt
```

### 4. Add the trained ML model

The trained `employee_models.pkl` file is excluded from this GitHub repository because of its large size.

Place the trained model file in the project root directory, alongside `main.py`.

### 5. Run the FastAPI application

```bash
python -m uvicorn main:app --reload
```

### 6. Access the application

- **Web Application:** http://127.0.0.1:8000
- **API Documentation:** http://127.0.0.1:8000/docs

## 🚀 Future Enhancements

- Cloud deployment of the complete application.
- Database integration for employee records.
- Advanced employee retention recommendations.
- Interactive analytics and filtering.
- Improved model performance and validation.

## 📌 Project Outcomes

This project demonstrates an end-to-end application of data analytics, machine learning, explainable AI, and business intelligence.

It combines predictive modelling with interactive visualization to help HR teams explore workforce trends and understand factors associated with employee attrition.

---

## 👨‍💻 Author

**Sandeep Raj KT**

B.Tech – Information Technology

- GitHub: [SandeepRajkt](https://github.com/SandeepRajkt)

---

⭐ If you find this project interesting, consider giving the repository a star!
