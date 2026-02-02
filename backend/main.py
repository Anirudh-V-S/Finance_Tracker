from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import datetime
import uvicorn

app = FastAPI(title="Advanced Finance Tracker API")

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mock Data for initial setup
class Transaction(BaseModel):
    id: int
    amount: float
    category: str
    description: str
    date: str
    user_id: int

class UserSummary(BaseModel):
    total_balance: float
    monthly_spending: float
    streak_days: int
    over_budget: bool

@app.get("/")
async def root():
    return {"message": "Finance Tracker API is running"}

@app.get("/api/dashboard/{user_id}", response_model=UserSummary)
async def get_dashboard(user_id: int):
    # Mock response
    return {
        "total_balance": 12450.50,
        "monthly_spending": 3200.00,
        "streak_days": 12,
        "over_budget": False
    }

@app.get("/api/history/{user_id}")
async def get_history(user_id: int, period: str = "monthly"):
    # Mock historical data
    return [
        {"period": "Jan", "amount": 2100},
        {"period": "Feb", "amount": 1800},
        {"period": "Mar", "amount": 2500},
        {"period": "Apr", "amount": 2200},
    ]

from ml_engine import predictor

# Mock Transaction Data for Log and ML
mock_transactions = [
    {"id": 1, "amount": 120.50, "category": "Food", "description": "Grocery Store", "date": "2026-02-01 14:30:00", "user_id": 1},
    {"id": 2, "amount": 45.00, "category": "Transport", "description": "Uber Ride", "date": "2026-02-01 10:15:00", "user_id": 1},
    {"id": 3, "amount": 850.00, "category": "Rent", "description": "Monthly Rent", "date": "2026-01-31 09:00:00", "user_id": 1},
    {"id": 4, "amount": 12.99, "category": "Entertainment", "description": "Netflix Subscription", "date": "2026-01-30 23:45:00", "user_id": 1},
    {"id": 5, "amount": 65.20, "category": "Food", "description": "Dinner with friends", "date": "2026-01-30 20:30:00", "user_id": 1},
    {"id": 6, "amount": 200.00, "category": "Shopping", "description": "New Sneakers", "date": "2026-01-29 15:20:00", "user_id": 1},
    {"id": 7, "amount": 35.00, "category": "Health", "description": "Pharmacy", "date": "2026-01-29 11:10:00", "user_id": 1},
    {"id": 8, "amount": 15.50, "category": "Food", "description": "Coffee Shop", "date": "2026-01-28 08:45:00", "user_id": 1},
]

mock_history = [
    {"date": (datetime.datetime.now() - datetime.timedelta(days=i)).strftime('%Y-%m-%d'), 
     "amount": 100 + (i % 7) * 20 + (i % 3) * 50} 
    for i in range(30, 0, -1)
]

@app.get("/api/transactions/{user_id}", response_model=List[Transaction])
async def get_transactions(user_id: int):
    return mock_transactions

@app.get("/api/predict/{user_id}")
async def predict_spending(user_id: int):
    # Train on mock data
    predictor.train(mock_history)
    # Predict next 7 days
    predictions = predictor.predict_next_7_days(mock_history[-5:])
    
    total_predicted = sum(p['predicted_amount'] for p in predictions)
    
    return {
        "predicted_next_week": total_predicted,
        "daily_forecast": predictions,
        "confidence": 0.89,
        "recommendation": "High spending predicted on Friday. Consider staying in!"
    }

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
