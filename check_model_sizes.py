
import pickle

with open("employee_models.pkl", "rb") as file:
    data = pickle.load(file)

for name in [
    "logistic_regression",
    "knn",
    "decision_tree",
    "random_forest",
    "svc"
]:
    size = len(pickle.dumps(data[name])) / (1024 * 1024)
    print(f"{name}: {size:.2f} MB")

print("\nPreprocessing components:")

for name in [
    "scaler",
    "label_encoder_gender",
    "label_encoder_education",
    "label_encoder_department",
    "label_encoder_overtime"
]:
    size = len(pickle.dumps(data[name])) / (1024 * 1024)
    print(f"{name}: {size:.4f} MB")
