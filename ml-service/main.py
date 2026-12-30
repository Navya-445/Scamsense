
from fastapi import FastAPI
from pydantic import BaseModel
import joblib
from sklearn.feature_extraction.text import ENGLISH_STOP_WORDS
from gemini_service import analyze_scam
from fastapi import HTTPException

# Create FastAPI application
app = FastAPI(title="Fraud Shield AI ML Service")

# Load the trained model
model = joblib.load("spam_model.pkl")
email_model = joblib.load("email_spam_model.pkl")


# Extract important words contributing to prediction
def get_important_words(message: str, prediction: str):
    vectorizer = model.named_steps["tfidf"]
    classifier = model.named_steps["classifier"]

    message_vector = vectorizer.transform([message])
    feature_names = vectorizer.get_feature_names_out()

    contributions = message_vector.toarray()[0] * classifier.coef_[0]

    if prediction == "spam":
        important_indices = contributions.argsort()[::-1]
    else:
        important_indices = contributions.argsort()

    important_words = []

    for index in important_indices:
        word = feature_names[index]

        if (
            message_vector[0, index] > 0
            and word not in ENGLISH_STOP_WORDS
        ):
            important_words.append(word)

        if len(important_words) == 5:
            break

    return important_words


# Define request data
class GeminiAnalysisRequest(BaseModel):
    content: str
    scan_type: str
class MessageRequest(BaseModel):
    message: str
class EmailRequest(BaseModel):
    sender: str
    subject: str
    body: str

# Health check API
@app.get("/")
def home():
    return {
        "message": "Fraud Shield AI ML Service is running!"
    }


# Message prediction API
@app.post("/predict")
def predict_message(data: MessageRequest):

    message = data.message.strip()

    if not message:
        return {
            "error": "Please enter a valid message"
        }

    prediction = model.predict([message])[0]

    probabilities = model.predict_proba([message])[0]

    class_probabilities = dict(
        zip(model.classes_, probabilities)
    )

    important_words = get_important_words(message, prediction)

    return {
        "message": message,
        "prediction": prediction,

        "confidence": round(
            float(class_probabilities[prediction]) * 100, 2
        ),
        "spam_probability": round(
            float(class_probabilities["spam"]) * 100, 2
        ),
        "ham_probability": round(
            float(class_probabilities["ham"]) * 100, 2
        ),
        "important_words": important_words
    }

@app.post("/predict-email")
def predict_email(data: EmailRequest):
    sender = data.sender.strip()
    subject = data.subject.strip()
    body = data.body.strip()

    if not sender or not subject or not body:
        return {"error": "Please provide valid email details"}

    # Combine email information for ML prediction
    email_text = f"{sender} {subject} {body}"

    # Predict using the email-specific model
    prediction = email_model.predict([email_text])[0]

    probabilities = email_model.predict_proba([email_text])[0]

    class_probabilities = dict(
        zip(email_model.classes_, probabilities)
    )

    return {
        "sender": sender,
        "subject": subject,
        "prediction": prediction,
        "confidence": round(
            float(class_probabilities[prediction]) * 100, 2
        ),
        "spam_probability": round(
            float(class_probabilities["spam"]) * 100, 2
        ),
        "ham_probability": round(
            float(class_probabilities["ham"]) * 100, 2
        )
    }

@app.post("/analyze-scam")
def analyze_scam_endpoint(data: GeminiAnalysisRequest):

    if not data.content.strip():
        raise HTTPException(
            status_code=400,
            detail="Content cannot be empty"
        )

    if data.scan_type not in ["SMS message", "Email"]:
        raise HTTPException(
            status_code=400,
            detail="Invalid scan type"
        )

    try:
        print("Sending request to Gemini...")

        analysis = analyze_scam(
            content=data.content,
            scan_type=data.scan_type
        )

        print("Gemini analysis completed successfully!")

        return {
            "success": True,
            "scanType": data.scan_type,
            "aiAnalysis": analysis
        }

    except Exception as error:
        print("Gemini API Error:", repr(error))

        raise HTTPException(
            status_code=503,
            detail="AI analysis is temporarily unavailable. Please try again."
        )
