import React, { useState, useEffect } from 'react';
import { Flame, TrendingUp, DollarSign, AlertCircle, Calendar } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const [data, setData] = useState({
    totalBalance: 0,
    monthlySpending: 0,
    streak: 0,
    isOverBudget: false
  });
  const [loading, setLoading] = useState(true);

  const [history, setHistory] = useState([
    { name: 'Mon', spent: 400 },
    { name: 'Tue', spent: 300 },
    { name: 'Wed', spent: 900 },
    { name: 'Thu', spent: 200 },
    { name: 'Fri', spent: 1500 },
    { name: 'Sat', spent: 100 },
    { name: 'Sun', spent: 50 },
  ]);

  useEffect(() => {
    fetch('http://localhost:8000/api/dashboard/1')
      .then(res => res.json())
      .then(result => {
        setData({
          totalBalance: result.total_balance,
          monthlySpending: result.monthly_spending,
          streak: result.streak_days,
          isOverBudget: result.over_budget
        });
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching dashboard data:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-8 animate-fade-in">
      <header className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Finance Overview</h1>
          <p className="text-slate-400 mt-2">Welcome back, Chief Financial Officer.</p>
        </div>
        <div className="glass-panel px-6 py-3 flex items-center gap-4">
          <div className="streak-counter">
            <Flame size={24} className="streak-fire" fill="#f59e0b" />
            <span>{data.streak} Day Streak</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="card glass-panel">
          <div className="flex justify-between items-start mb-4">
            <p className="text-slate-400 font-medium">Total Balance</p>
            <DollarSign className="text-indigo-500" />
          </div>
          <h2 className="text-4xl font-bold">${data.totalBalance.toLocaleString()}</h2>
          <div className="mt-4 flex items-center gap-2 text-emerald-500 text-sm">
            <TrendingUp size={16} />
            <span>+2.4% from last month</span>
          </div>
        </div>

        <div className="card glass-panel">
          <div className="flex justify-between items-start mb-4">
            <p className="text-slate-400 font-medium">Monthly Spending</p>
            <Calendar className="text-pink-500" />
          </div>
          <h2 className="text-4xl font-bold">${data.monthlySpending.toLocaleString()}</h2>
          <div className="mt-4 flex items-center gap-2 text-slate-400 text-sm">
            <span>Budget: $5,000</span>
          </div>
        </div>

        <div className="card glass-panel">
          <div className="flex justify-between items-start mb-4">
            <p className="text-slate-400 font-medium">Alerts</p>
            <AlertCircle className={data.isOverBudget ? "text-red-500" : "text-emerald-500"} />
          </div>
          <h2 className="text-xl font-semibold">
            {data.isOverBudget ? "Budget Limit Exceeded!" : "All systems normal"}
          </h2>
          <p className="text-slate-400 mt-2 text-sm">
            {data.isOverBudget ? "You spent 12% more on Dining." : "You are well within your budget."}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card glass-panel">
          <h3 className="text-xl font-semibold mb-6">Weekly Spending Analysis</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Line
                  type="monotone"
                  dataKey="spent"
                  stroke="#6366f1"
                  strokeWidth={3}
                  dot={{ fill: '#6366f1', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card glass-panel">
          <h3 className="text-xl font-semibold mb-6">AI Predictions</h3>
          <div className="space-y-6">
            <div className="p-4 bg-slate-800/50 rounded-xl border border-white/5">
              <p className="text-sm text-slate-400">Predicted Next Month</p>
              <p className="text-2xl font-bold text-indigo-400 mt-1">$3,150.00</p>
              <p className="text-xs text-slate-500 mt-2">Confidence: 89%</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                <AlertCircle size={20} />
              </div>
              <p className="text-sm text-slate-300">
                AI suggests lowering your <span className="text-white font-medium">Leisure</span> spending by $150 to meet your goal.
              </p>
            </div>
            <button className="btn-primary w-full">View Detailed Report</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
