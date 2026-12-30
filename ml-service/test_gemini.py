import os
from dotenv import load_dotenv
from google import genai

# Load environment variables
load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")
MODEL = os.getenv("GEMINI_MODEL")

if not API_KEY or not MODEL:
    raise ValueError("Gemini API key or model is missing!")

# Initialize Gemini client
client = genai.Client(api_key=API_KEY)

# Send a test prompt
response = client.models.generate_content(
    model=MODEL,
    contents="Explain in two sentences what a phishing email is."
)

print("\nGemini Response:")
print(response.text)