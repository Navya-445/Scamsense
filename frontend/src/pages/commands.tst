cd Downloads\Fraud-Shield-AI\ml-service
venv\Scripts\activate
uvicorn main:app --reload --port 8000

cd Downloads\Fraud-Shield-AI\backend
npm run dev

cd Downloads\Fraud-Shield-AI\frontend
npm run dev