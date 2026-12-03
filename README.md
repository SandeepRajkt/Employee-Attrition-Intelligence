# 🚀 Employee Attrition Intelligence

### AI-Powered Employee Attrition Prediction System

An intelligent machine learning web application that predicts whether an employee is likely to leave or stay in an organization using five classification algorithms.

---

## 📌 Project Overview

Employee attrition is a major challenge for organizations. Identifying employees who may leave can help HR teams improve workforce planning and employee retention strategies.

**Employee Attrition Intelligence** analyzes employee-related information and predicts potential employee attrition using machine learning.

The application combines five classification models through a majority voting mechanism to generate a final prediction.

## 🎯 Project Objectives

- Predict employee attrition using machine learning.
- Analyze employee information and workplace-related factors.
- Compare predictions from multiple classification algorithms.
- Implement majority voting for final prediction.
- Integrate machine learning models with a FastAPI backend.
- Provide an interactive web application.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Programming |
| Pandas | Data manipulation |
| NumPy | Numerical operations |
| Scikit-learn | Machine learning |
| FastAPI | Backend development |
| HTML | Frontend structure |
| CSS | UI styling |
| JavaScript | Frontend interaction |
| Uvicorn | Application server |
| Pickle | Model serialization |

## 🤖 Machine Learning Algorithms

This project uses five classification algorithms:

1. Logistic Regression
2. K-Nearest Neighbors (KNN)
3. Decision Tree
4. Random Forest
5. Support Vector Classifier (SVC)

### Majority Voting

Each model generates an individual prediction.

- `1` – Likely to Leave
- `0` – Likely to Stay

If three or more models predict that an employee is likely to leave, the final prediction is **Likely to Leave**. Otherwise, the final prediction is **Likely to Stay**.

## ⚙️ Key Features

- Employee information input form.
- Categorical data encoding.
- Numerical feature scaling.
- Five machine learning predictions.
- Majority voting mechanism.
- Individual model prediction comparison.
- Final employee attrition prediction.
- FastAPI-based backend integration.

## 🏗️ Project Structure

```text
Employee-Attrition-Intelligence/
│
├── main.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
├── Employee_Classification.ipynb
├── Employee_Analytics_data.csv
│
├── EMPLOYEE ANALYTICS AI REPORT.pdf
└── EMPLOYEE ANALYTICS AI REPORT.docx
```

**Note:** The trained model file (`employee_models.pkl`) is not included in this repository because it exceeds GitHub's standard file size limit. It must be generated or obtained separately and placed in the project root directory before running the application.

## 💻 Installation and Setup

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

### 4. Add the trained model

Place the trained `employee_models.pkl` file in the main project directory, alongside `main.py`.

### 5. Run the FastAPI application

```bash
python -m uvicorn main:app --reload
```

### 6. Open the application

**Web Application:** http://127.0.0.1:8000

**API Documentation:** http://127.0.0.1:8000/docs

## 🔮 Future Enhancements

- Interactive HR analytics dashboard.
- Employee attrition risk classification.
- Model performance comparison charts.
- Explainable AI for prediction insights.
- Cloud deployment.
- Database integration for employee records.

## 📊 Project Outcomes

The application demonstrates the integration of multiple machine learning classification algorithms into a web-based employee attrition prediction system.

It provides individual model predictions and a final majority-voting result to support employee workforce analysis.

## 👨‍💻 Author

**Sandeep Raj KT**

GitHub: [SandeepRajkt](https://github.com/SandeepRajkt)

---

⭐ If you find this project interesting, feel free to explore the repository!