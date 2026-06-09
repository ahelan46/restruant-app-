"use client";

import React, { useState } from "react";
import { 
  IndianRupee, TrendingUp, TrendingDown, Wallet, 
  CreditCard, Receipt, Plus, X, UploadCloud,
  FileText, Printer, BarChart3, Clock, CheckCircle2, AlertCircle
} from "lucide-react";

// --- MOCK DATA ---
const mockSales = {
  today: 45600,
  orders: 320,
  averageBill: 142,
  refunds: 1200,
  breakdown: [
    { type: "Dine-In", amount: 25000, percent: 55 },
    { type: "Takeaway", amount: 10000, percent: 22 },
    { type: "Delivery", amount: 10600, percent: 23 },
  ],
  topItems: [
    { name: "Chicken Biryani", qty: 120, revenue: 26400 },
    { name: "Masala Dosa", qty: 95, revenue: 6650 },
    { name: "Cold Coffee", qty: 80, revenue: 3200 },
  ],
  hourly: [
    { time: "9 AM", amount: 2000 },
    { time: "1 PM", amount: 12000 },
    { time: "8 PM", amount: 15000 },
  ]
};

const mockExpensesData = {
  today: 8500,
  monthly: 210000,
  pending: 25000,
  recent: [
    { id: 1, date: "04-Jun", category: "Inventory", amount: 5000, desc: "Vegetables & Poultry" },
    { id: 2, date: "04-Jun", category: "Electricity", amount: 1500, desc: "Utility Bill" },
    { id: 3, date: "03-Jun", category: "Maintenance", amount: 1000, desc: "AC Repair" },
    { id: 4, date: "03-Jun", category: "Miscellaneous", amount: 1000, desc: "Staff Meal" },
  ]
};

const mockCashRegister = {
  opening: 5000,
  sales: 12000,
  refunds: 500,
  closing: 16500,
  movements: [
    { time: "09:00 AM", type: "Opening", amount: 5000 },
    { time: "12:30 PM", type: "Sale", amount: 2000 },
    { time: "02:15 PM", type: "Refund", amount: -500 },
  ]
};

const mockPayments = {
  distribution: [
    { method: "Cash", txns: 80, amount: 12000, color: "bg-green-500" },
    { method: "UPI", txns: 150, amount: 20000, color: "bg-blue-500" },
    { method: "Card", txns: 70, amount: 10000, color: "bg-purple-500" },
    { method: "Wallet", txns: 20, amount: 3600, color: "bg-orange-500" },
  ],
  upiBreakdown: [
    { app: "Google Pay", amount: 8000 },
    { app: "PhonePe", amount: 7000 },
    { app: "Paytm", amount: 5000 },
  ]
};

export default function FinanceDashboard() {
  const [isExpenseDrawerOpen, setIsExpenseDrawerOpen] = useState(false);
  const [expenseForm, setExpenseForm] = useState({ category: "", amount: "", desc: "" });
  const [expenses, setExpenses] = useState(mockExpensesData.recent);

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const newExpense = {
      id: Date.now(),
      date: "04-Jun", // Mocked date
      category: expenseForm.category || "Miscellaneous",
      amount: parseInt(expenseForm.amount) || 0,
      desc: expenseForm.desc
    };
    setExpenses([newExpense, ...expenses]);
    setIsExpenseDrawerOpen(false);
    setExpenseForm({ category: "", amount: "", desc: "" });
  };

  const netProfit = mockSales.today - mockExpensesData.today;

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6 overflow-y-auto">
      
      {/* Header & Quick Actions */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Finance Overview</h1>
          <p className="text-gray-500 mt-1 font-medium">Track your revenue, expenses, and cash flow.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-all shadow-sm">
            <Printer size={16}/> Print Report
          </button>
          <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-all shadow-sm">
            <FileText size={16}/> Export Sales
          </button>
          <button 
            onClick={() => setIsExpenseDrawerOpen(true)}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-all shadow-sm"
          >
            <Plus size={16}/> Add Expense
          </button>
        </div>
      </div>

      {/* Level 1: Main KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Revenue Card */}
        <div className="bg-gradient-to-br from-green-600 to-emerald-800 rounded-2xl p-6 shadow-md text-white relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 opacity-20 group-hover:opacity-30 transition-opacity"><IndianRupee size={120}/></div>
          <div className="relative z-10">
            <p className="text-green-100 font-bold uppercase tracking-wider text-xs mb-2">Today's Sales</p>
            <p className="text-4xl font-black mb-4 flex items-center gap-2">₹{mockSales.today.toLocaleString()} <TrendingUp size={24} className="text-green-300"/></p>
            <div className="flex justify-between text-sm border-t border-white/20 pt-3">
              <div>
                <span className="text-green-200 block text-xs">Orders</span>
                <span className="font-bold">{mockSales.orders}</span>
              </div>
              <div>
                <span className="text-green-200 block text-xs">Avg Bill</span>
                <span className="font-bold">₹{mockSales.averageBill}</span>
              </div>
              <div>
                <span className="text-red-300 block text-xs">Refunds</span>
                <span className="font-bold text-red-200">₹{mockSales.refunds}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Expenses Card */}
        <div className="bg-gradient-to-br from-red-500 to-rose-700 rounded-2xl p-6 shadow-md text-white relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 opacity-20 group-hover:opacity-30 transition-opacity"><TrendingDown size={120}/></div>
          <div className="relative z-10">
            <p className="text-red-100 font-bold uppercase tracking-wider text-xs mb-2">Today's Expenses</p>
            <p className="text-4xl font-black mb-4 flex items-center gap-2">₹{mockExpensesData.today.toLocaleString()} <TrendingDown size={24} className="text-red-200"/></p>
            <div className="flex justify-between text-sm border-t border-white/20 pt-3">
              <div>
                <span className="text-red-200 block text-xs">Monthly</span>
                <span className="font-bold">₹{(mockExpensesData.monthly / 100000).toFixed(1)}L</span>
              </div>
              <div>
                <span className="text-red-200 block text-xs">Pending Payments</span>
                <span className="font-bold text-yellow-300">₹{mockExpensesData.pending.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Net Profit Card */}
        <div className="bg-gradient-to-br from-blue-900 to-indigo-900 rounded-2xl p-6 shadow-md text-white relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 opacity-20 group-hover:opacity-30 transition-opacity"><BarChart3 size={120}/></div>
          <div className="relative z-10">
            <p className="text-blue-200 font-bold uppercase tracking-wider text-xs mb-2">Net Profit (Today)</p>
            <p className="text-4xl font-black mb-4">₹{netProfit.toLocaleString()}</p>
            <div className="text-sm border-t border-white/20 pt-3 flex items-center justify-between">
              <span className="text-blue-200 text-xs">Profit Margin</span>
              <span className="font-bold text-green-400 bg-green-400/20 px-2 py-0.5 rounded text-xs">{((netProfit / mockSales.today) * 100).toFixed(1)}%</span>
            </div>
          </div>
        </div>

      </div>

      {/* Level 2: Payments & Cash Register */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Payment Summary */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <CreditCard size={18} className="text-blue-600"/> Payment Summary
            </h3>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
            
            {/* Overview & Distribution */}
            <div className="space-y-4">
              <div className="flex h-4 rounded-full overflow-hidden mb-6">
                {mockPayments.distribution.map((m, i) => (
                  <div key={i} className={`h-full ${m.color}`} style={{ width: `${(m.amount / mockSales.today) * 100}%` }}></div>
                ))}
              </div>
              <div className="space-y-3">
                {mockPayments.distribution.map((method, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${method.color}`}></div>
                      <span className="text-sm font-bold text-gray-700">{method.method}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-800">₹{method.amount.toLocaleString()}</div>
                      <div className="text-[10px] font-bold text-gray-400 uppercase">{method.txns} Txns</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* UPI Breakdown */}
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <h4 className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-wider text-center">UPI Breakdown</h4>
              <div className="space-y-3">
                {mockPayments.upiBreakdown.map((upi, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-white p-2 rounded-lg border border-gray-100">
                    <span className="text-sm font-bold text-gray-700">{upi.app}</span>
                    <span className="text-sm font-bold text-blue-600">₹{upi.amount.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
            
          </div>
        </div>

        {/* Cash Register */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-orange-50/50 flex justify-between items-center">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <Wallet size={18} className="text-orange-500"/> Cash Register
            </h3>
            <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold border border-green-200">Status: OPEN</span>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
            
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-gray-50 p-3 rounded-xl border border-gray-100">
                <span className="text-sm font-semibold text-gray-600">Opening Cash</span>
                <span className="font-bold text-gray-800">₹{mockCashRegister.opening.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center bg-green-50 p-3 rounded-xl border border-green-100">
                <span className="text-sm font-semibold text-green-700">Cash Sales</span>
                <span className="font-bold text-green-800">+ ₹{mockCashRegister.sales.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center bg-red-50 p-3 rounded-xl border border-red-100">
                <span className="text-sm font-semibold text-red-700">Refunds/Out</span>
                <span className="font-bold text-red-800">- ₹{mockCashRegister.refunds.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center bg-blue-50 p-3 rounded-xl border border-blue-100">
                <span className="text-sm font-semibold text-blue-800">Closing Expected</span>
                <span className="font-black text-blue-900 text-lg">₹{mockCashRegister.closing.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase mb-3 tracking-wider">Recent Cash Moves</h4>
                <div className="space-y-2">
                  {mockCashRegister.movements.map((move, idx) => (
                    <div key={idx} className="flex justify-between items-center border-b border-gray-50 pb-2 last:border-0 last:pb-0 text-sm">
                      <div>
                        <span className="font-bold text-gray-700">{move.type}</span>
                        <span className="text-xs text-gray-400 block">{move.time}</span>
                      </div>
                      <span className={`font-bold ${move.amount < 0 ? 'text-red-500' : 'text-green-500'}`}>
                        {move.amount < 0 ? '-' : '+'}₹{Math.abs(move.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <button className="w-full mt-4 py-3 bg-gray-800 hover:bg-gray-900 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-sm">
                 Close Register
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* Level 3: Details (Sales Breakdown, Top Items, Expenses) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Sales by Type & Top Items */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-wider flex items-center gap-2"><BarChart3 size={16}/> Sales Breakdown</h4>
            <div className="space-y-4">
              {mockSales.breakdown.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-bold text-gray-700">{item.type}</span>
                    <span className="font-bold text-blue-600">₹{item.amount.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${item.percent}%` }}></div>
                  </div>
                </div>
              ))}
            </div>

            <h4 className="text-xs font-bold text-gray-400 uppercase mt-8 mb-4 tracking-wider">Hourly Trend (Highlights)</h4>
            <div className="flex justify-between items-end h-20 gap-2">
              <div className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-blue-100 rounded-t-md relative group h-full flex items-end">
                  <div className="w-full bg-blue-300 rounded-t-md" style={{height: '20%'}}></div>
                </div>
                <span className="text-[10px] font-bold text-gray-500">9 AM</span>
              </div>
              <div className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-blue-100 rounded-t-md relative group h-full flex items-end">
                  <div className="w-full bg-blue-400 rounded-t-md" style={{height: '70%'}}></div>
                </div>
                <span className="text-[10px] font-bold text-gray-500">1 PM</span>
              </div>
              <div className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-blue-100 rounded-t-md relative group h-full flex items-end">
                  <div className="w-full bg-blue-600 rounded-t-md shadow-sm" style={{height: '100%'}}></div>
                </div>
                <span className="text-[10px] font-bold text-gray-500">8 PM</span>
              </div>
            </div>
          </div>

          <div>
             <h4 className="text-xs font-bold text-gray-400 uppercase mb-4 tracking-wider flex items-center gap-2"><TrendingUp size={16}/> Top Selling Items</h4>
             <div className="space-y-3">
               {mockSales.topItems.map((item, idx) => (
                 <div key={idx} className="flex justify-between items-center p-3 rounded-xl bg-gray-50 border border-gray-100 hover:bg-gray-100 transition-colors">
                   <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center font-bold text-xs shadow-sm">{idx + 1}</div>
                     <div>
                       <p className="text-sm font-bold text-gray-800">{item.name}</p>
                       <p className="text-xs text-gray-500">{item.qty} Qty Sold</p>
                     </div>
                   </div>
                   <span className="font-bold text-green-600">₹{item.revenue.toLocaleString()}</span>
                 </div>
               ))}
             </div>
          </div>

        </div>

        {/* Expenses List */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-red-50/50 flex justify-between items-center">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <Receipt size={18} className="text-red-500"/> Recent Expenses
            </h3>
          </div>
          <div className="flex-1 overflow-auto p-4">
            <div className="space-y-3">
              {expenses.map((expense) => (
                <div key={expense.id} className="p-3 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-sm font-bold text-gray-800">{expense.category}</span>
                    <span className="text-sm font-bold text-red-600">- ₹{expense.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">{expense.desc}</span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase">{expense.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="p-4 border-t border-gray-100 bg-gray-50">
            <button 
              onClick={() => setIsExpenseDrawerOpen(true)}
              className="w-full py-2 bg-white border border-gray-200 text-red-600 font-bold text-sm rounded-lg hover:bg-red-50 transition-colors shadow-sm"
            >
              + Record Expense
            </button>
          </div>
        </div>

      </div>

      {/* Add Expense Slide-out Drawer */}
      {isExpenseDrawerOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-[400px] bg-white h-full shadow-2xl animate-slide-in-right flex flex-col">
            
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Receipt size={20} className="text-red-500"/> Add New Expense
              </h2>
              <button onClick={() => setIsExpenseDrawerOpen(false)} className="p-2 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <form id="expenseForm" onSubmit={handleAddExpense} className="space-y-6">
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Category *</label>
                  <select 
                    required 
                    value={expenseForm.category}
                    onChange={(e) => setExpenseForm({...expenseForm, category: e.target.value})}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none bg-white text-sm"
                  >
                    <option value="">Select Category</option>
                    <option value="Inventory">Inventory (Food/Beverage)</option>
                    <option value="Electricity">Electricity & Utilities</option>
                    <option value="Maintenance">Maintenance & Repairs</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Miscellaneous">Miscellaneous</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Amount (₹) *</label>
                  <div className="relative">
                    <IndianRupee className="absolute left-3 top-2.5 text-gray-400" size={18} />
                    <input 
                      required 
                      type="number" 
                      min="1"
                      placeholder="e.g. 5000" 
                      value={expenseForm.amount} 
                      onChange={(e) => setExpenseForm({...expenseForm, amount: e.target.value})} 
                      className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none text-sm font-bold" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                  <textarea 
                    rows={3} 
                    placeholder="What was this expense for?" 
                    value={expenseForm.desc} 
                    onChange={(e) => setExpenseForm({...expenseForm, desc: e.target.value})} 
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none resize-none text-sm"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Upload Receipt (Optional)</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-gray-50 transition-colors cursor-pointer group">
                    <UploadCloud size={32} className="mx-auto text-gray-400 group-hover:text-blue-500 transition-colors mb-2"/>
                    <p className="text-sm font-semibold text-gray-600">Click to upload or drag and drop</p>
                    <p className="text-xs text-gray-400 mt-1">SVG, PNG, JPG or PDF (max. 5MB)</p>
                  </div>
                </div>

              </form>
            </div>

            <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-4">
              <button type="button" onClick={() => setIsExpenseDrawerOpen(false)} className="flex-1 py-2.5 px-4 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button type="submit" form="expenseForm" className="flex-1 py-2.5 px-4 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 shadow-sm transition-colors flex items-center justify-center gap-2">
                <CheckCircle2 size={18}/> Save Expense
              </button>
            </div>
            
          </div>
        </div>
      )}

    </div>
  );
}
