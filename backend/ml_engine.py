import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
from datetime import datetime, timedelta

class FinancePredictor:
    def __init__(self):
        self.model = RandomForestRegressor(n_estimators=100)
        
    def prepare_data(self, history: list):
        """
        history: list of dicts with {'date': 'YYYY-MM-DD', 'amount': float}
        """
        df = pd.DataFrame(history)
        df['date'] = pd.to_datetime(df['date'])
        df = df.sort_values('date')
        
        # Feature engineering: day of week, day of month, previous 3 days spending
        df['day_of_week'] = df['date'].dt.dayofweek
        df['day_of_month'] = df['date'].dt.day
        
        # Lag features
        df['lag_1'] = df['amount'].shift(1)
        df['lag_2'] = df['amount'].shift(2)
        df['lag_3'] = df['amount'].shift(3)
        
        df = df.dropna()
        return df

    def train(self, history: list):
        if len(history) < 10:
            return False # Not enough data
            
        df = self.prepare_data(history)
        X = df[['day_of_week', 'day_of_month', 'lag_1', 'lag_2', 'lag_3']]
        y = df['amount']
        
        self.model.fit(X, y)
        return True

    def predict_next_7_days(self, recent_history: list):
        """
        Expects at least 3 most recent days to predict the next.
        """
        # This is a simplified iterative prediction
        try:
            current_date = pd.to_datetime(recent_history[-1]['date'])
            last_amounts = [recent_history[-1]['amount'], recent_history[-2]['amount'], recent_history[-3]['amount']]
            
            predictions = []
            for i in range(1, 8):
                next_date = current_date + timedelta(days=i)
                features = np.array([[
                    next_date.dayofweek,
                    next_date.day,
                    last_amounts[0],
                    last_amounts[1],
                    last_amounts[2]
                ]])
                
                pred = self.model.predict(features)[0]
                predictions.append({
                    "date": next_date.strftime('%Y-%m-%d'),
                    "predicted_amount": round(float(pred), 2)
                })
                
                # Update last amounts for next iteration
                last_amounts = [pred] + last_amounts[:2]
                
            return predictions
        except Exception as e:
            return [{"error": str(e)}]

# Global predictor instance
predictor = FinancePredictor()
