
import pandas as pd
import joblib

from sklearn.model_selection import train_test_split, StratifiedKFold, cross_validate
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    precision_score,
    recall_score,
    f1_score,
    make_scorer
)

# 1. Load dataset
df = pd.read_csv(
    "data/SMSSpamCollection",
    sep="\t",
    header=None,
    names=["label", "message"]
)

# 2. Split dataset into training and testing data
X = df["message"]
y = df["label"]

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

# 3. Create ML pipeline
model = Pipeline([
    ("tfidf", TfidfVectorizer()),
    ("classifier", LogisticRegression(
        max_iter=1000,
         class_weight={"ham": 1, "spam": 2}
         ))
])
cv = StratifiedKFold(
    n_splits=5,
    shuffle=True,
    random_state=42
)
scoring = {
    "accuracy": "accuracy",
    "spam_precision": make_scorer(precision_score, pos_label="spam"),
    "spam_recall": make_scorer(recall_score, pos_label="spam"),
    "spam_f1": make_scorer(f1_score, pos_label="spam")
}
cv_results = cross_validate(
    model,
    X_train,
    y_train,
    cv=cv,
    scoring=scoring
)

print("\n5-Fold Cross-Validation Results")

for metric in scoring:
    scores = cv_results[f"test_{metric}"]
    print(f"{metric}: {scores.mean():.4f} (+/- {scores.std():.4f})")
# 4. Train model
model.fit(X_train, y_train)

# 5. Predict test data
y_pred = model.predict(X_test)
# Identify legitimate messages incorrectly predicted as spam

results = pd.DataFrame({
    "message": X_test,
    "actual": y_test,
    "predicted": y_pred
})

false_positives = results[
    (results["actual"] == "ham") &
    (results["predicted"] == "spam")
]

print("\nFalse Positive Messages:")
print(false_positives.to_string(index=False))

# 6. Evaluate model
accuracy = accuracy_score(y_test, y_pred)

print("\nModel Evaluation")
print("----------------------")
print(f"Accuracy: {accuracy * 100:.2f}%")

print("\nClassification Report:")
print(classification_report(y_test, y_pred))

print("\nConfusion Matrix:")
print(confusion_matrix(y_test, y_pred))

# 7. Save trained model
joblib.dump(model, "spam_model.pkl")

print("\nModel trained and saved successfully!")
