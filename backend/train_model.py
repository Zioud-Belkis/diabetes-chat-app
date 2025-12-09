import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
import joblib
import os

print("🔍 Starting training...")

# -----------------------------
# 1) Load dataset
# -----------------------------
CSV_PATH = os.path.join("model", "diabetes.csv")

if not os.path.exists(CSV_PATH):
    print("❌ ERROR: diabetes.csv NOT FOUND at:", CSV_PATH)
    exit()

print("✔️ CSV found:", CSV_PATH)

df = pd.read_csv(CSV_PATH)
print("✔️ CSV loaded successfully! Shape:", df.shape)

# -----------------------------
# 2) Prepare data
# -----------------------------
X = df.drop("Outcome", axis=1)
y = df["Outcome"]

print("✔️ Features & labels ready.")
print("   X shape:", X.shape)
print("   y shape:", y.shape)

# -----------------------------
# 3) Split data
# -----------------------------
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

print("✔️ Data split done!")
print("   Train size:", len(X_train))
print("   Test size:", len(X_test))

# -----------------------------
# 4) Train model
# -----------------------------
print("🔄 Training model... (this may take a few seconds)")

model = LogisticRegression(max_iter=2000)

try:
    model.fit(X_train, y_train)
except Exception as e:
    print("❌ TRAINING FAILED!")
    print("Error:", e)
    exit()

print("✔️ Model trained successfully!")
print("   Training score:", model.score(X_train, y_train))
print("   Testing score:", model.score(X_test, y_test))

# -----------------------------
# 5) Save model
# -----------------------------
MODEL_PATH = os.path.join("model", "diabetes_model.pkl")

try:
    joblib.dump(model, MODEL_PATH)
    print("✔️ Model saved to:", MODEL_PATH)
except Exception as e:
    print("❌ ERROR saving model:", e)
    exit()

print("🎉 ALL DONE! Model is ready.")
