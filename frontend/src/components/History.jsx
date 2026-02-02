import React, { useState, useEffect } from 'react';
import { Calendar, Filter, Download, ArrowUpRight, ArrowDownLeft, Search } from 'lucide-react';

const History = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        // Fetch transactions from backend
        fetch('http://localhost:8000/api/transactions/1')
            .then(res => res.json())
            .then(data => {
                setTransactions(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch transactions:", err);
                setLoading(false);
            });
    }, []);

    const filteredTransactions = transactions.filter(t =>
        t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-8 animate-fade-in">
            <header className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-3xl font-bold gradient-text">Spending History</h1>
                    <p className="text-slate-400 mt-2">View and manage your transaction log.</p>
                </div>
                <div className="flex gap-4">
                    <button className="glass-panel px-4 py-2 flex items-center gap-2 text-slate-300 hover:text-white transition-colors">
                        <Download size={18} />
                        <span>Export CSV</span>
                    </button>
                    <button className="btn-primary flex items-center gap-2">
                        <Calendar size={18} />
                        <span>Date Range</span>
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 gap-6">
                <div className="card glass-panel overflow-hidden">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                        <div className="relative w-full md:w-96">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <input
                                type="text"
                                placeholder="Search transactions..."
                                className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-slate-200 focus:outline-none focus:border-indigo-500/50 transition-colors"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="flex items-center gap-3">
                            <Filter size={18} className="text-slate-400" />
                            <select className="bg-slate-900/50 border border-white/10 rounded-lg py-1.5 px-3 text-sm text-slate-300 focus:outline-none">
                                <option>All Categories</option>
                                <option>Food</option>
                                <option>Transport</option>
                                <option>Rent</option>
                                <option>Shopping</option>
                            </select>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-white/5 text-slate-400 text-sm font-medium">
                                    <th className="pb-4 pl-4">Transaction</th>
                                    <th className="pb-4">Category</th>
                                    <th className="pb-4">Date & Time</th>
                                    <th className="pb-4 text-right pr-4">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {loading ? (
                                    <tr>
                                        <td colSpan="4" className="py-10 text-center text-slate-500">Loading transactions...</td>
                                    </tr>
                                ) : filteredTransactions.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="py-10 text-center text-slate-500">No transactions found.</td>
                                    </tr>
                                ) : (
                                    filteredTransactions.map((t) => (
                                        <tr key={t.id} className="group hover:bg-white/5 transition-colors">
                                            <td className="py-5 pl-4">
                                                <div className="flex items-center gap-3">
                                                    <div className={`p-2 rounded-lg ${t.amount > 500 ? 'bg-red-500/10 text-red-400' : 'bg-indigo-500/10 text-indigo-400'}`}>
                                                        {t.amount > 500 ? <ArrowUpRight size={18} /> : <ArrowDownLeft size={18} />}
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-slate-200">{t.description}</p>
                                                        <p className="text-xs text-slate-500">ID: #{t.id.toString().padStart(4, '0')}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-5">
                                                <span className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-300 border border-white/5">
                                                    {t.category}
                                                </span>
                                            </td>
                                            <td className="py-5">
                                                <div className="text-sm">
                                                    <p className="text-slate-300">{t.date.split(' ')[0]}</p>
                                                    <p className="text-xs text-slate-500">{t.date.split(' ')[1]}</p>
                                                </div>
                                            </td>
                                            <td className="py-5 text-right pr-4">
                                                <span className={`font-bold ${t.amount > 500 ? 'text-rose-400' : 'text-slate-200'}`}>
                                                    -${t.amount.toFixed(2)}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default History;
