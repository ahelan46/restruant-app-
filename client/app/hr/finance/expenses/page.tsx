"use client";

import React, { useState, useEffect } from "react";
import { 
  TrendingDown, Receipt, Plus, X, UploadCloud,
  CheckCircle2, Loader2, AlertCircle, IndianRupee
} from "lucide-react";
import { httpClient } from "../../../lib/authService";

export default function ExpensesDashboard() {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isExpenseDrawerOpen, setIsExpenseDrawerOpen] = useState(false);
  const [expenseForm, setExpenseForm] = useState({ category: "", amount: "", description: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      setIsLoading(true);
      const res = await httpClient.get("/api/finance/expenses/");
      setExpenses(res.data);
    } catch (err: any) {
      console.error("Failed to fetch expenses", err);
      setError(err.message || "Failed to load expenses");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!expenseForm.category || !expenseForm.amount) return;

    try {
      setIsSubmitting(true);
      const payload = {
        category: expenseForm.category,
        amount: parseFloat(expenseForm.amount),
        description: expenseForm.description
      };
      
      const res = await httpClient.post("/api/finance/expenses/", payload);
      setExpenses([res.data, ...expenses]);
      setIsExpenseDrawerOpen(false);
      setExpenseForm({ category: "", amount: "", description: "" });
    } catch (err: any) {
      console.error("Failed to add expense", err);
      alert("Failed to add expense. " + (err.response?.data?.detail || ""));
    } finally {
      setIsSubmitting(false);
    }
  };

  const todayExpenses = expenses
    .filter(e => new Date(e.created_at).toDateString() === new Date().toDateString())
    .reduce((sum, e) => sum + parseFloat(e.amount), 0);

  const totalExpenses = expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 text-red-600 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center">
        <AlertCircle size={48} className="text-red-500 mb-4" />
        <h3 className="text-lg font-bold text-gray-800">Error Loading Expenses</h3>
        <p className="text-gray-500 mb-4">{error}</p>
        <button onClick={fetchExpenses} className="px-4 py-2 bg-red-600 text-white rounded-lg">Retry</button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6 overflow-y-auto relative">
      
      {/* Header & Quick Actions */}
      <div className="flex justify-between items-end bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Expense Tracker</h1>
          <p className="text-gray-500 mt-2 font-medium">Monitor operational costs and log new expenses.</p>
        </div>
        <div>
          <button 
            onClick={() => setIsExpenseDrawerOpen(true)}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-md hover:shadow-lg"
          >
            <Plus size={18}/> Log New Expense
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-red-500 to-rose-700 rounded-2xl p-6 shadow-md text-white relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 opacity-20 group-hover:opacity-30 transition-opacity"><TrendingDown size={140}/></div>
          <div className="relative z-10">
            <p className="text-red-100 font-bold uppercase tracking-widest text-xs mb-3">Today's Expenses</p>
            <p className="text-5xl font-black mb-2">₹{todayExpenses.toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-center">
            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mb-2">Total Logged Expenses</p>
            <p className="text-4xl font-black text-gray-800">₹{totalExpenses.toLocaleString()}</p>
        </div>
      </div>

      {/* Expense List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col flex-1 overflow-hidden">
        <div className="p-5 border-b border-gray-100 bg-slate-50 flex justify-between items-center">
          <h3 className="font-extrabold text-gray-900 flex items-center gap-2 text-lg">
            <Receipt size={20} className="text-red-500"/> Expense History
          </h3>
        </div>
        <div className="p-2">
          {expenses.length === 0 ? (
            <div className="text-center py-12 text-gray-400 font-medium">No expenses logged yet.</div>
          ) : (
            <div className="space-y-2">
              {expenses.map((expense) => (
                <div key={expense.id} className="p-4 rounded-xl border border-gray-100 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                      <Receipt size={18} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{expense.category}</p>
                      <p className="text-sm text-gray-500">{expense.description || "No description"}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-red-600 text-lg">- ₹{parseFloat(expense.amount).toLocaleString()}</p>
                    <p className="text-xs font-bold text-gray-400 uppercase">{new Date(expense.created_at).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Expense Drawer */}
      {isExpenseDrawerOpen && (
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-end overflow-hidden rounded-2xl">
          <div className="w-[450px] bg-white h-full shadow-2xl animate-slide-in-right flex flex-col">
            
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-slate-50">
              <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
                <Receipt size={22} className="text-red-500"/> Log Expense
              </h2>
              <button onClick={() => setIsExpenseDrawerOpen(false)} className="p-2 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <form id="expenseForm" onSubmit={handleAddExpense} className="space-y-6">
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Category *</label>
                  <select 
                    required 
                    value={expenseForm.category}
                    onChange={(e) => setExpenseForm({...expenseForm, category: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none bg-slate-50 hover:bg-slate-100 transition-colors text-sm font-semibold"
                  >
                    <option value="">Select Category</option>
                    <option value="Inventory">Inventory (Food/Beverage)</option>
                    <option value="Electricity">Electricity & Utilities</option>
                    <option value="Maintenance">Maintenance & Repairs</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Payroll">Payroll</option>
                    <option value="Miscellaneous">Miscellaneous</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Amount (₹) *</label>
                  <div className="relative">
                    <IndianRupee className="absolute left-4 top-3 text-gray-400" size={20} />
                    <input 
                      required 
                      type="number" 
                      min="1"
                      step="0.01"
                      placeholder="0.00" 
                      value={expenseForm.amount} 
                      onChange={(e) => setExpenseForm({...expenseForm, amount: e.target.value})} 
                      className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none text-lg font-black bg-slate-50" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Description</label>
                  <textarea 
                    rows={4} 
                    placeholder="Brief details about this expense..." 
                    value={expenseForm.description} 
                    onChange={(e) => setExpenseForm({...expenseForm, description: e.target.value})} 
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none resize-none text-sm font-medium bg-slate-50"
                  ></textarea>
                </div>

              </form>
            </div>

            <div className="p-6 border-t border-gray-100 bg-white flex gap-4">
              <button type="button" onClick={() => setIsExpenseDrawerOpen(false)} className="flex-1 py-3 px-4 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-slate-50 transition-colors">
                Cancel
              </button>
              <button disabled={isSubmitting} type="submit" form="expenseForm" className="flex-1 py-3 px-4 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 shadow-md transition-colors flex items-center justify-center gap-2 disabled:opacity-70">
                {isSubmitting ? <Loader2 size={20} className="animate-spin" /> : <CheckCircle2 size={20}/>}
                {isSubmitting ? "Saving..." : "Save Expense"}
              </button>
            </div>
            
          </div>
        </div>
      )}

    </div>
  );
}
