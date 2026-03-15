import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Wallet, PieChart as PieChartIcon, Plus } from 'lucide-react';

const Budget = () => {
    const { tripId } = useParams();
    const [expenses] = useState([
        { id: '1', desc: 'Flight Tickets', category: 'Transport', amount: 8500, paidBy: 'Kodis', date: '2026-09-01' },
        { id: '2', desc: 'Hotel Booking', category: 'Accommodation', amount: 4200, paidBy: 'Rahul', date: '2026-09-02' },
        { id: '3', desc: 'Dinners', category: 'Food', amount: 1500, paidBy: 'Kodis', date: '2026-09-03' },
    ]);

    const totalBudget = 25000;
    const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);
    const splitPerPerson = totalSpent / 2; // Assuming 2 travelers for demo

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

            <div className="flex justify-between items-end mb-10 text-slate-900 border-b border-slate-200 pb-6">
                <div>
                    <h1 className="text-4xl font-extrabold tracking-tight">Trip Budget</h1>
                    <p className="text-slate-500 mt-2 font-medium">Trip: {tripId}</p>
                </div>
                <button className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-full font-bold hover:bg-blue-700 transition shadow-md">
                    <Plus size={18} /> Add Expense
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                    <div className="p-4 bg-blue-50 text-blue-600 rounded-xl"><Wallet size={24} /></div>
                    <div>
                        <p className="text-sm font-semibold text-slate-500">Total Budget</p>
                        <h3 className="text-2xl font-bold">₹{totalBudget}</h3>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
                    <div className="p-4 bg-orange-50 text-orange-600 rounded-xl"><PieChartIcon size={24} /></div>
                    <div>
                        <p className="text-sm font-semibold text-slate-500">Total Spent</p>
                        <h3 className="text-2xl font-bold">₹{totalSpent}</h3>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center">
                    <p className="text-sm font-semibold text-slate-500 mb-2">Budget Remaining</p>
                    <div className="w-full bg-slate-100 rounded-full h-3 mb-2">
                        <div className="bg-blue-500 h-3 rounded-full" style={{ width: `${(totalSpent / totalBudget) * 100}%` }}></div>
                    </div>
                    <p className="text-xs font-medium text-slate-400 text-right">₹{totalBudget - totalSpent} left</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/50">
                    <h3 className="text-lg font-bold text-slate-900">Recent Expenses</h3>
                </div>

                <div className="divide-y divide-slate-100">
                    {expenses.map(expense => (
                        <div key={expense.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition">
                            <div>
                                <h4 className="font-bold text-slate-900">{expense.desc}</h4>
                                <div className="flex items-center gap-3 mt-1 text-sm text-slate-500">
                                    <span className="bg-slate-100 px-2 py-0.5 rounded text-xs font-semibold">{expense.category}</span>
                                    <span>Paid by {expense.paidBy}</span>
                                    <span>{expense.date}</span>
                                </div>
                            </div>
                            <div className="text-xl font-bold text-slate-900">
                                ₹{expense.amount}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-8 bg-blue-50 text-blue-900 p-6 rounded-2xl border border-blue-100 text-center">
                <span className="opacity-80">Currently, each person's share is </span>
                <strong className="text-xl">₹{splitPerPerson}</strong>
            </div>

        </div>
    );
};

export default Budget;
