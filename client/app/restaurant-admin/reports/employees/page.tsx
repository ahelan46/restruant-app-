"use client";

import React from "react";
import { 
  Users, UserCheck, CalendarOff, IndianRupee, 
  Download, Printer, FileText, TrendingUp, Award, BarChart2, Briefcase, Loader2
} from "lucide-react";
import { usePolling } from "../../../hooks/usePolling";

export default function EmployeeReportsPage() {
  const { data: reportsData, loading } = usePolling<any>('/api/hr/employees/reports/', 30000);

  if (loading && !reportsData) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px]">
        <Loader2 className="animate-spin text-purple-600" size={40} />
      </div>
    );
  }

  const kpis = reportsData?.kpis || { total_employees: 0, attendance_rate: 0, leaves_taken: 0, payroll_cost: 0 };
  const topPerformers = reportsData?.top_performers || [];
  const deptPerformance = reportsData?.department_performance || [];
  const attendanceReport = reportsData?.attendance_report || [];
  const payrollSummary = reportsData?.payroll_summary || [];
  const attendanceTrend = reportsData?.attendance_trend || [];

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6 overflow-y-auto">
      
      {/* Header & Export Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Employee Reports</h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">Measure staff attendance, performance, and payroll.</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-3 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors shadow-sm">
            <Printer size={16} /> Print
          </button>
          <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-3 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors shadow-sm">
            <FileText size={16} className="text-red-500" /> PDF
          </button>
          <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-3 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors shadow-sm">
            <Download size={16} className="text-green-600" /> Excel
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-purple-600"><Users size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Total Employees</p>
          <p className="text-3xl font-black text-purple-700">{kpis.total_employees}</p>
          <p className="text-xs font-bold text-gray-500 mt-2">Active Staff</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-blue-600"><UserCheck size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Attendance Rate</p>
          <p className="text-3xl font-black text-blue-600">{kpis.attendance_rate}%</p>
          <p className="text-xs font-bold text-green-600 mt-2 flex items-center gap-1"><TrendingUp size={12}/> {kpis.attendance_rate > 90 ? '+2%' : '-1%'} vs Last Month</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-orange-600"><CalendarOff size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Leaves Taken</p>
          <p className="text-3xl font-black text-orange-600">{kpis.leaves_taken}</p>
          <p className="text-xs font-bold text-gray-500 mt-2">This Month</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-5 text-green-600"><IndianRupee size={80}/></div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Payroll Cost</p>
          <p className="text-3xl font-black text-green-700">₹{kpis.payroll_cost.toLocaleString('en-IN')}</p>
          <p className="text-xs font-bold text-gray-500 mt-2">Estimated For Current Month</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column - Charts & Top Performers */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Top Performers */}
          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl shadow-sm border border-indigo-100 p-6 flex flex-col relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 opacity-5 text-indigo-600"><Award size={150}/></div>
            <h3 className="font-bold text-indigo-900 text-lg mb-4 flex items-center gap-2"><Award size={20} className="text-indigo-600"/> Top Performers</h3>
            
            <div className="space-y-4 relative z-10">
              {topPerformers.map((emp: any, index: number) => {
                const colors = [
                  { bg: 'bg-indigo-100', text: 'text-indigo-700', border: 'border-indigo-50' },
                  { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-50' },
                  { bg: 'bg-sky-100', text: 'text-sky-700', border: 'border-sky-50' }
                ];
                const c = colors[index % colors.length];
                return (
                  <div key={index} className={`flex items-center gap-4 bg-white p-3 rounded-xl shadow-sm border ${c.border}`}>
                    <div className={`w-10 h-10 rounded-full ${c.bg} ${c.text} font-black flex items-center justify-center text-lg`}>#{index + 1}</div>
                    <div>
                      <p className="font-bold text-gray-800">{emp.name}</p>
                      <p className={`text-xs font-bold ${c.text}`}>{emp.orders_handled} Orders Handled</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Department Performance */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-6"><Briefcase className="text-purple-600" size={18}/> Department Performance</h3>
            <div className="space-y-5">
              {deptPerformance.map((dept: any, index: number) => {
                const bgColors = ['bg-purple-400', 'bg-purple-500', 'bg-purple-600', 'bg-purple-700'];
                return (
                  <div key={index}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-bold text-gray-700">{dept.name}</span>
                      <span className="text-sm font-black text-purple-700">{dept.score}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2.5">
                      <div className={`${bgColors[index % bgColors.length]} h-2.5 rounded-full`} style={{width: `${dept.score}%`}}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Attendance Trend Chart */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-6"><TrendingUp className="text-blue-600" size={18}/> Attendance Trend</h3>
            <div className="flex items-end gap-4 h-32 pb-2 border-b border-gray-100">
              {attendanceTrend.map((trend: any, index: number) => {
                 const bg = index === 1 ? 'bg-blue-400 hover:bg-blue-500' : (index === 0 ? 'bg-blue-200 hover:bg-blue-400' : 'bg-blue-300 hover:bg-blue-400');
                 return (
                  <div key={index} className="flex flex-col items-center gap-2 flex-1 group">
                    <span className="text-xs font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">{trend.rate}%</span>
                    <div className={`w-full rounded-t-md transition-colors ${bg} ${index === 1 ? 'shadow-sm' : ''}`} style={{height: `${trend.rate}%`}}></div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">{trend.week}</span>
                  </div>
                 );
              })}
            </div>
          </div>

        </div>

        {/* Data Tables Column */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Attendance Report */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
              <h3 className="font-bold text-gray-800 flex items-center gap-2"><UserCheck size={18} className="text-blue-600"/> Attendance Report (Last 30 Days)</h3>
              <select className="text-xs font-bold border border-gray-200 rounded-lg px-2 py-1 outline-none text-gray-600">
                <option>All Staff</option>
                <option>Service</option>
                <option>Kitchen</option>
              </select>
            </div>
            <div className="p-0">
              <table className="w-full text-left">
                <thead className="bg-gray-50">
                  <tr className="border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                    <th className="p-4 font-bold">Employee</th>
                    <th className="p-4 font-bold text-right">Present Days</th>
                    <th className="p-4 font-bold text-right">Absent Days</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceReport.map((att: any, index: number) => (
                    <tr key={index} className="border-b border-gray-50 hover:bg-blue-50/50 transition-colors">
                      <td className="p-4 font-bold text-gray-800">{att.name}</td>
                      <td className="p-4 text-right font-bold text-blue-600">{att.present}</td>
                      <td className="p-4 text-right font-bold text-red-500">{att.absent}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Performance Report */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
              <h3 className="font-bold text-gray-800 flex items-center gap-2"><BarChart2 size={18} className="text-indigo-600"/> Performance Report</h3>
            </div>
            <div className="p-0">
              <table className="w-full text-left">
                <thead className="bg-gray-50">
                  <tr className="border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                    <th className="p-4 font-bold">Employee Name</th>
                    <th className="p-4 font-bold text-right">Orders Handled (MTD)</th>
                  </tr>
                </thead>
                <tbody>
                  {topPerformers.map((emp: any, index: number) => (
                    <tr key={index} className="border-b border-gray-50 hover:bg-indigo-50/50 transition-colors">
                      <td className="p-4 font-bold text-gray-800">{emp.name}</td>
                      <td className="p-4 text-right font-bold text-indigo-700">{emp.orders_handled}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Payroll Summary */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
              <h3 className="font-bold text-gray-800 flex items-center gap-2"><IndianRupee size={18} className="text-green-600"/> Payroll Summary</h3>
            </div>
            <div className="p-0">
              <table className="w-full text-left">
                <thead className="bg-gray-50">
                  <tr className="border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                    <th className="p-4 font-bold">Employee Name</th>
                    <th className="p-4 font-bold text-right">Estimated Salary</th>
                  </tr>
                </thead>
                <tbody>
                  {payrollSummary.map((emp: any, index: number) => (
                    <tr key={index} className="border-b border-gray-50 hover:bg-green-50/50 transition-colors">
                      <td className="p-4 font-bold text-gray-800">{emp.name}</td>
                      <td className="p-4 text-right font-bold text-green-700">₹{emp.salary.toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
