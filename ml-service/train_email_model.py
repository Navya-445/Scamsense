
from pathlib import Path
from email import policy
from email.parser import BytesParser

import pandas as pd
import joblib

from sklearn.model_selection import (
    train_test_split,
    StratifiedKFold,
    cross_val_score
)

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline

from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)


# Dataset folder paths
BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data" / "email_dataset"


def extract_email_text(file_path):
    with open(file_path, "rb") as file:
        email_message = BytesParser(
            policy=policy.default
        ).parse(file)

    sender = email_message.get("From", "")
    subject = email_message.get("Subject", "")

    body_parts = []

    if email_message.is_multipart():
        for part in email_message.walk():
            if part.get_content_type() == "text/plain":
                try:
                    body_parts.append(part.get_content())
                except Exception:
                    continue
    else:
        if email_message.get_content_type() == "text/plain":
            try:
                body_parts.append(email_message.get_content())
            except Exception:
                pass

    body = " ".join(body_parts)

    return f"{sender} {subject} {body}"


def load_email_dataset():
    emails = []

    folders = {
        "easy_ham": "ham",
        "spam": "spam"
    }

    for folder_name, label in folders.items():
        folder_path = DATA_DIR / folder_name

        for file_path in folder_path.iterdir():
            if file_path.is_file() and file_path.name != "cmds":
                try:
                    email_text = extract_email_text(file_path)

                    if email_text.strip():
                        emails.append({
                            "message": email_text,
                            "label": label
                        })

                except Exception as error:
                    print(f"Skipping {file_path.name}: {error}")

    return pd.DataFrame(emails)


if __name__ == "__main__":

    # Load dataset
    df = load_email_dataset()

    print("Total Emails:", len(df))
    print("\nClass Distribution:")
    print(df["label"].value_counts())

    # Separate email text and labels
    X = df["message"]
    y = df["label"]

    # Split dataset into training and testing data
    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42,
        stratify=y
    )

    # Selected TF-IDF + Logistic Regression pipeline
    model = Pipeline([
        ("tfidf", TfidfVectorizer(
            stop_words="english",
            max_features=50000,
            ngram_range=(1, 2),
            min_df=2
        )),

        ("classifier", LogisticRegression(
            max_iter=1000,
            class_weight="balanced"
        ))
    ])

    # Stratified 5-Fold Cross-Validation
    print("\nRunning 5-Fold Cross-Validation...")

    skf = StratifiedKFold(
        n_splits=5,
        shuffle=True,
        random_state=42
    )

    cv_scores = cross_val_score(
        model,
        X_train,
        y_train,
        cv=skf,
        scoring="accuracy"
    )

    print("\nFold Accuracy Scores:", cv_scores)

    print(
        "Mean CV Accuracy:",
        round(cv_scores.mean() * 100, 2),
        "%"
    )

    print(
        "Standard Deviation:",
        round(cv_scores.std() * 100, 2),
        "%"
    )

    # Train final model
    print("\nTraining Final Email Classification Model...")

    model.fit(X_train, y_train)

    # Evaluate on unseen test data
    y_pred = model.predict(X_test)

    print("\nFinal Model Evaluation")
    print("----------------------")

    print(
        "Test Accuracy:",
        round(accuracy_score(y_test, y_pred) * 100, 2),
        "%"
    )

    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))

    print("\nConfusion Matrix:")
    print(confusion_matrix(y_test, y_pred))

    # Save final trained model
    model_path = BASE_DIR / "email_spam_model.pkl"

    joblib.dump(model, model_path)

    print("\nFinal Email Model Saved Successfully!")
    print("Model Path:", model_path)
