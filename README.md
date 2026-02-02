# 💰 Advanced Finance Tracker

An intelligent, full-stack personal finance management application featuring real-time analytics, machine learning-driven spending predictions, and a streak-based engagement system.

![Finance Tracker Preview](https://via.placeholder.com/1200x600.png?text=Advanced+Finance+Tracker+Dashboard)

## 🚀 Features

-   **📊 Dynamic Dashboard**: Full visibility of your total balance, monthly spending, and current streaks.
-   **🤖 ML Spending Prediction**: Leveraging `scikit-learn` to forecast your future spending habits and provide personalized financial recommendations.
-   **📅 History & Analytics**: Visualize your spending patterns across different timeframes (Weekly, Monthly, Yearly) using interactive charts.
-   **🔥 Streak System**: Gamified financial tracking to help you stay consistent with your budget goals.
-   **🛡️ Secure & Responsive**: Modern, glassmorphism-inspired UI built with React and Tailwind-like aesthetics, fully responsive for all devices.
-   **🔔 Smart Notifications**: Automatic budget alerts and high-spending warnings.

## 🛠️ Tech Stack

### Frontend
-   **Framework**: [React 19](https://react.dev/)
-   **Build Tool**: [Vite](https://vitejs.dev/)
-   **Styling**: Vanilla CSS (Custom Glassmorphism Design)
-   **Icons**: [Lucide React](https://lucide.dev/)
-   **Charts**: [Recharts](https://recharts.org/)

### Backend
-   **Framework**: [FastAPI](https://fastapi.tiangolo.com/)
-   **Language**: Python 3.x
-   **ML Engine**: Scikit-learn, NumPy, Pandas
-   **Server**: Uvicorn

## 🛠️ Installation & Setup

### Prerequisites
-   Node.js (v18+)
-   Python (v3.9+)
-   npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/Finance_Tracker.git
cd Finance_Tracker
```

### 2. Backend Setup
```bash
cd backend
python -m venv venv
# Windows
.\venv\Scripts\activate
# Linux/macOS
source venv/bin/activate

pip install -r requirements.txt
python main.py
```
The backend will be running at `http://localhost:8000`.

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```
The frontend will be running at `http://localhost:5173`.

## 📂 Project Structure

```text
Finance_Tracker/
├── backend/                # FastAPI Application
│   ├── main.py             # API Endpoints
│   ├── ml_engine.py        # ML Prediction Logic
│   └── requirements.txt    # Python Dependencies
├── frontend/               # React Application
│   ├── src/
│   │   ├── components/     # UI Components
│   │   ├── App.jsx         # Main Application Logic
│   │   └── index.css       # Global Styles & Design System
│   └── package.json        # JS Dependencies
└── README.md               # Project Documentation
```

## 🧠 Machine Learning Model
The application uses a **Linear Regression** model to analyze historical transaction data. It identifies trends in daily spending and predicts the likely expenditure for the upcoming 7 days, helping users plan their finances proactively.

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
Built with ❤️ by [Your Name]
