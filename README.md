# Employee Attrition Intelligence Platform

An end-to-end **HR Analytics and Employee Attrition Prediction Platform** that combines Machine Learning, Explainable AI (SHAP), Power BI dashboards, and FastAPI to help organizations analyze workforce trends and identify employees at risk of leaving.

## 🚀 Live Application

| Resource | Link |
|---|---|
| Web Application | https://employee-attrition-intelligence-351j.onrender.com |
| API Documentation | https://employee-attrition-intelligence-351j.onrender.com/docs |
| API Health Check | https://employee-attrition-intelligence-351j.onrender.com/health |
| GitHub Repository | https://github.com/SandeepRajkt/Employee-Attrition-Intelligence |
| Hugging Face Model | https://huggingface.co/Sandeep-KT/employee-attrition-model |

*Note: The Hugging Face model repository is private and requires authorized access.*

## 📌 Project Overview

Employee attrition is a major challenge for organizations because it affects workforce stability, recruitment costs, employee productivity, and business performance.

This project develops an integrated HR analytics platform that analyzes employee data, identifies workforce patterns, predicts employee attrition, and explains important prediction factors.

The platform combines predictive Machine Learning models, SHAP-based explainability, interactive Power BI dashboards, and a FastAPI web application to provide data-driven insights for HR decision-making.

## 🎯 Project Objectives

- Analyze employee workforce data and identify attrition patterns.
- Perform data cleaning, preprocessing, and exploratory data analysis.
- Build and evaluate multiple Machine Learning classification models.
- Predict employee attrition using trained models.
- Combine model predictions using majority voting.
- Explain prediction factors using SHAP.
- Develop interactive HR analytics dashboards using Power BI.
- Deploy the prediction system through a FastAPI web application.

## 📊 Dataset Information

| Attribute | Description |
|---|---|
| Dataset | Employee Analytics Dataset |
| Records | 100,000 |
| Input Features | 18 |
| Target Variable | Attrition |
| Problem Type | Binary Classification |

The dataset contains employee-related information, including:

- Age and demographic information
- Education level and job level
- Department
- Years at company
- Years in current role
- Years since promotion
- Monthly working hours
- Job satisfaction
- Performance score
- Overtime
- Work-life balance
- Distance from home
- Previous companies
- Training hours
- Projects completed
- Salary

The target variable, `Attrition`, represents whether an employee has left the organization.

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
| Model Serialization | Pickle |
| Model Hosting | Hugging Face |
| Application Hosting | Render |
| Development Tools | Jupyter Notebook, VS Code, Git, GitHub |

## ⚙️ Project Workflow

1. Dataset collection and understanding
2. Data cleaning and preprocessing
3. Exploratory Data Analysis (EDA)
4. Feature preparation and encoding
5. Feature scaling and model training
6. Model evaluation and comparison
7. Model optimization
8. SHAP-based model explainability
9. Power BI dashboard development
10. FastAPI integration
11. Interactive web application development
12. Cloud deployment

## 🤖 Machine Learning Models

Five classification algorithms were implemented and evaluated:

1. Logistic Regression
2. K-Nearest Neighbors (KNN)
3. Decision Tree
4. Random Forest
5. Support Vector Classifier (SVC)

### Model Performance

| Model | Accuracy |
|---|---:|
| Logistic Regression | 65.66% |
| KNN | 58.00% |
| Decision Tree | 56.17% |
| Random Forest (Optimized) | 65.60% |
| SVC | 65.63% |

*Note: These values represent the recorded model evaluation results. The optimized Random Forest result reflects the optimized deployment model.*

### Ensemble Prediction

The application uses a majority voting approach to combine predictions from all five classification models.

Each model generates an individual prediction:

- Logistic Regression
- KNN
- Decision Tree
- Random Forest
- SVC

The final prediction is determined by the majority decision:

- **Likely to Leave:** More than half of the models predict attrition.
- **Not Likely to Leave:** More than half of the models predict no attrition.

This approach combines the predictions of multiple classifiers into one final result.

## 🔍 Explainable AI – SHAP

SHAP (SHapley Additive exPlanations) was implemented to understand how employee attributes influence Machine Learning predictions.

### Key Features

- Global feature importance analysis
- Individual employee prediction explanations
- Identification of important attrition-related factors
- Improved transparency of Machine Learning predictions

### Important Features Identified

- Overtime
- Monthly Hours
- Distance From Home

SHAP analysis helps interpret model behavior and understand which employee characteristics contribute to predictions.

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

Presents important factors influencing employee attrition predictions.

![SHAP Explainability](Screenshots/shap-explainability.png)

## 🌐 FastAPI Web Application

A web application was developed using FastAPI to integrate the trained Machine Learning models with an interactive frontend.

### Application Features

- Interactive homepage
- Employee information input
- Employee attrition prediction
- Prediction result and probability information
- Risk classification
- Five-model prediction comparison
- Majority voting mechanism
- API health monitoring
- Interactive API documentation

### Application Screenshots

**Homepage**

![Homepage](Screenshots/homepage.png)

**Prediction Result**

![Prediction Result](Screenshots/prediction-result.png)

**API Integration**

![API Integration](Screenshots/api-integration.png)

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Application homepage |
| GET | `/health` | API health status |
| GET | `/categories` | Retrieve categorical options |
| POST | `/predict` | Predict employee attrition |
| GET | `/docs` | Interactive API documentation |

### Prediction Response

The prediction endpoint returns:

- Final prediction
- Attrition result
- Number of models predicting each class
- Individual predictions from all five models

Example response:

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

## ☁️ Deployment Architecture

The application uses a cloud-based deployment architecture.

| Component | Platform |
|---|---|
| Web Application and API | Render |
| Optimized ML Model Hosting | Hugging Face |
| Source Code Management | GitHub |

### Model Optimization

The original trained model bundle was approximately 283 MB.

To support deployment within the available memory limits, the Random Forest model was optimized by reducing its complexity.

The optimized model bundle is approximately 26.87 MB.

The optimized bundle retains all five classification models and the required preprocessing components.

### Deployment Workflow

1. The application is deployed on Render.
2. The optimized model bundle is hosted on Hugging Face.
3. The application downloads the model bundle using authorized Hugging Face access.
4. Employee information is submitted through the web interface.
5. All five models generate predictions.
6. Majority voting determines the final attrition result.
7. The result is returned to the web application.

## 📁 Project Structure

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

```powershell
venv\Scripts\activate
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Configure the Machine Learning Model

The optimized model bundle is hosted in a private Hugging Face repository and is excluded from the GitHub repository.

For local execution, configure your Hugging Face access token:

**PowerShell:**

```powershell
$env:HF_TOKEN="your_hugging_face_token"
```

Use an authorized token with access to the private model repository.

Alternatively, the application supports a local model file named `employee_models.pkl` in the project root when using its local fallback configuration.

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

## 💡 Key Highlights

- End-to-end HR analytics and attrition prediction platform
- Analysis of 100,000 employee records
- Five Machine Learning classification algorithms
- Optimized Random Forest model
- Majority voting-based ensemble prediction
- SHAP-based explainable AI
- Five-page interactive Power BI dashboard
- FastAPI-based prediction service
- Cloud-hosted optimized model bundle
- Live web application deployment

## 🔮 Future Enhancements

- Integration with live HR databases
- Advanced employee retention recommendations
- Automated HR reporting
- Model performance monitoring
- Model retraining and continuous evaluation
- Enhanced prediction explainability

## 👨‍💻 Author

**Sandeep Raj KT**

B.Tech – Information Technology

- GitHub: [SandeepRajkt](https://github.com/SandeepRajkt)

---

⭐ If you find this project interesting, consider giving the repository a star!