import pickle
import joblib
import os

# Load original bundle
with open("employee_models.pkl", "rb") as file:
    model_data = pickle.load(file)

# Load optimized Random Forest
small_rf = joblib.load("notebooks/random_forest_small.pkl")

# Replace only Random Forest
model_data["random_forest"] = small_rf

# Save as a separate bundle
with open("employee_models_optimized.pkl", "wb") as file:
    pickle.dump(model_data, file, protocol=pickle.HIGHEST_PROTOCOL)

# Verify
with open("employee_models_optimized.pkl", "rb") as file:
    verified = pickle.load(file)

print("Optimized bundle created successfully!")
print("Models:", [
    "logistic_regression",
    "knn",
    "decision_tree",
    "random_forest",
    "svc"
])
print("Random Forest trees:", len(verified["random_forest"].estimators_))
print("Total bundle size:",
      round(os.path.getsize("employee_models_optimized.pkl") / (1024 * 1024), 2),
      "MB")
print("Original bundle preserved.")
