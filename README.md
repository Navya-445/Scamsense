# 🛡️ ScamSense – AI-Powered Scam Detection System

ScamSense is an AI-powered scam detection application that analyzes SMS messages and emails using Machine Learning and AI to identify potentially suspicious content.

## ✨ Features

- **Message Scanner:** Detects potentially fraudulent SMS and text messages.
- **Email Scanner:** Analyzes email content for suspicious patterns.
- **Risk Analysis:** Displays risk scores, risk levels and detected keywords.
- **ML Prediction:** Classifies messages and emails using trained ML models.
- **AI Analysis:** Provides additional insights using Gemini API.

## 🛠️ Tech Stack

- **Frontend:** React.js, TypeScript, Vite, Tailwind CSS
- **Backend:** Node.js, Express.js, TypeScript
- **ML Service:** Python, FastAPI, Scikit-learn
- **ML Techniques:** TF-IDF Vectorization, Logistic Regression
- **AI Integration:** Gemini API

## 🧠 Machine Learning Pipeline

- Text preprocessing and cleaning
- TF-IDF feature extraction
- Logistic Regression classification
- Spam and legitimate message prediction
- Integration of trained models with the application

## 📸 Screenshots

### Dashboard
![ScamSense Dashboard](docs/screenshots/dashboard.png)



## 📊 Datasets

This project uses two public datasets for training the Machine Learning models (not included in this repository).

1. **SMS Spam Collection Dataset**
   - **Source:** [UCI Machine Learning Repository](https://archive.ics.uci.edu/dataset/228/sms+spam+collection)
   - **Creators:** Tiago A. Almeida & José María Gómez Hidalgo
   - **DOI:** [10.24432/C5CC84](https://doi.org/10.24432/C5CC84)
   - **License:** CC BY 4.0

2. **SpamAssassin Public Corpus**
   - **Source:** [Apache SpamAssassin Public Corpus](https://spamassassin.apache.org/old/publiccorpus/)
   - **Maintainer:** Apache SpamAssassin Project

## 🔐 Environment Configuration

Configure the required environment variables in local `.env` files, including your Gemini API key.

**Note:** Trained ML model files (`.pkl`) and datasets are excluded from this repository and remain local.

## 👩‍💻 Author

**Navya Vincent**

Full Stack Developer | React.js | Node.js | Python
