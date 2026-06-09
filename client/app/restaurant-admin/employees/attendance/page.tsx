"use client";

import React, { useState, useEffect } from "react";
import { 
  UserCheck, UserX, Clock, Calendar, 
  Search, Plus, X, Download, FileText
} from "lucide-react";
import { httpClient } from "../../../lib/authService";

export default function AttendancePage() {
  const [activeTab, setActiveTab] = useState("daily");
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().split('T')[0]);
  
  // Data states
  const [metrics, setMetrics] = useState({ present: 0, absent: 0, late: 0, on_leave: 0 });
  const [dailyRecords, setDailyRecords] = useState<any[]>([]);
  const [allAttendances, setAllAttendances] = useState<any[]>([]);
  const [employees, setEmployees] = useState<any[]>([]);
  
  const [loading, setLoading] = useState(true);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    employee: "", status: "Present"
  });

  const fetchDailyData = async () => {
    setLoading(true);
    try {
      const dashRes = await httpClient.get(`/api/hr/attendance/dashboard_data/?date=${selectedDate}`);
      setMetrics(dashRes.data.metrics);
      setDailyRecords(dashRes.data.daily_records || []);
    } catch (error) {
      console.error("Failed to fetch daily data", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchInitialData = async () => {
    try {
      const [allAttRes, empRes] = await Promise.all([
        httpClient.get("/api/hr/attendance/"),
        httpClient.get("/api/hr/employees/")
      ]);
      setAllAttendances(allAttRes.data);
      setEmployees(empRes.data);
    } catch (error) {
      console.error("Failed to fetch initial data", error);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    fetchDailyData();
  }, [selectedDate]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.employee) return;

    try {
      const timeStr = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

      // If status is present or late, we need a check in time
      const checkInTime = (formData.status === 'Present' || formData.status === 'Late') ? timeStr : null;

      const payload = {
        employee: parseInt(formData.employee),
        date: selectedDate,
        status: formData.status,
        check_in_time: checkInTime,
        method: "PIN" // "Manual" is not in the backend's allowed choices
      };

      const existingRecord = dailyRecords.find(r => String(r.employee) === String(formData.employee));

      if (existingRecord) {
        await httpClient.patch(`/api/hr/attendance/${existingRecord.id}/`, payload);
      } else {
        await httpClient.post("/api/hr/attendance/", payload);
      }

      await fetchDailyData();
      setIsDrawerOpen(false);
      setFormData({ employee: "", status: "Present" });
    } catch (error) {
      console.error("Failed to mark attendance", error);
      alert("Failed to mark attendance. Please check the console for details.");
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Present': return <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">Present</span>;
      case 'Absent': return <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">Absent</span>;
      case 'Late': return <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">Late</span>;
      case 'Leave': return <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">On Leave</span>;
      default: return null;
    }
  };

  // Generate monthly report data
  const generateMonthlyReport = () => {
    const reportMap: Record<string, any> = {};
    
    // Using current month for now. Can be expanded to filter by selected month.
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    allAttendances.forEach(att => {
      const attDate = new Date(att.date);
      if (attDate.getMonth() === currentMonth && attDate.getFullYear() === currentYear) {
        const empId = att.employee_details?.id;
        if (!empId) return;

        if (!reportMap[empId]) {
          reportMap[empId] = {
            id: empId,
            empId: `EMP${String(empId).padStart(3, '0')}`,
            name: `${att.employee_details.first_name} ${att.employee_details.last_name}`,
            present: 0,
            absent: 0,
            leave: 0,
            total: 0
          };
        }

        reportMap[empId].total += 1;
        if (att.status === 'Present' || att.status === 'Late') reportMap[empId].present += 1;
        if (att.status === 'Absent') reportMap[empId].absent += 1;
        if (att.status === 'Leave') reportMap[empId].leave += 1;
      }
    });

    return Object.values(reportMap);
  };

  const monthlyReport = generateMonthlyReport();

  if (loading) {
    return <div className="p-8 flex justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div></div>;
  }

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">
      
      {/* Dashboard Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">Present Today</p>
            <p className="text-2xl font-bold text-green-600">{metrics.present}</p>
          </div>
          <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600"><UserCheck size={24}/></div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">Absent</p>
            <p className="text-2xl font-bold text-red-600">{metrics.absent}</p>
          </div>
          <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-600"><UserX size={24}/></div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">Late Arrival</p>
            <p className="text-2xl font-bold text-orange-600">{metrics.late}</p>
          </div>
          <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center text-orange-600"><Clock size={24}/></div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">On Leave</p>
            <p className="text-2xl font-bold text-purple-600">{metrics.on_leave}</p>
          </div>
          <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600"><Calendar size={24}/></div>
        </div>
      </div>

      {/* Header & Tabs */}
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Attendance</h1>
            <p className="text-sm text-gray-500 mt-1">Track daily check-ins and monthly attendance reports.</p>
          </div>
          
          <div className="flex bg-white rounded-lg p-1 border border-gray-200 w-fit">
            <button 
              onClick={() => setActiveTab("daily")}
              className={`px-6 py-2 text-sm font-bold rounded-md transition-colors ${activeTab === 'daily' ? 'bg-blue-50 text-blue-700' : 'text-gray-500 hover:text-gray-800'}`}
            >
              Daily Attendance
            </button>
            <button 
              onClick={() => setActiveTab("monthly")}
              className={`px-6 py-2 text-sm font-bold rounded-md transition-colors ${activeTab === 'monthly' ? 'bg-blue-50 text-blue-700' : 'text-gray-500 hover:text-gray-800'}`}
            >
              Monthly Report
            </button>
          </div>
        </div>

        <div className="flex gap-4 mb-1">
          {activeTab === 'daily' ? (
            <button 
              onClick={() => setIsDrawerOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors"
            >
              <Plus size={18} /> Mark Attendance
            </button>
          ) : (
            <div className="flex gap-2">
              <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors shadow-sm">
                <FileText size={18} className="text-red-500" /> Export PDF
              </button>
              <button className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors shadow-sm">
                <Download size={18} className="text-green-600" /> Export Excel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
        
        {/* TAB 1: DAILY ATTENDANCE */}
        {activeTab === 'daily' && (
          <div className="flex-1 overflow-auto">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <div className="flex items-center gap-3">
                <h3 className="font-bold text-gray-700">Date:</h3>
                <input 
                  type="date" 
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-500 font-medium text-gray-700 bg-white"
                />
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-2 text-gray-400" size={16} />
                <input type="text" placeholder="Search employee..." className="pl-9 pr-4 py-1.5 border border-gray-200 rounded-lg text-sm outline-none focus:border-blue-500" />
              </div>
            </div>
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 sticky top-0 shadow-sm z-10">
                <tr className="border-b border-gray-100 text-sm text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-semibold">Employee</th>
                  <th className="p-4 font-semibold">Role</th>
                  <th className="p-4 font-semibold">Check-In</th>
                  <th className="p-4 font-semibold">Check-Out</th>
                  <th className="p-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {dailyRecords.map(record => (
                  <tr key={record.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-gray-800">{record.employee_details?.first_name} {record.employee_details?.last_name}</div>
                      <div className="text-xs text-gray-500 font-mono mt-0.5">EMP{String(record.employee).padStart(3, '0')}</div>
                    </td>
                    <td className="p-4 font-medium text-gray-700">{record.employee_details?.role}</td>
                    <td className="p-4 font-bold text-gray-800">{record.check_in_time ? record.check_in_time.slice(0, 5) : "-"}</td>
                    <td className="p-4 font-bold text-gray-800">{record.check_out_time ? record.check_out_time.slice(0, 5) : "-"}</td>
                    <td className="p-4">{getStatusBadge(record.status)}</td>
                  </tr>
                ))}
                {dailyRecords.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-500">
                      No attendance records for today.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 2: MONTHLY REPORT */}
        {activeTab === 'monthly' && (
          <div className="flex-1 overflow-auto">
             <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <h3 className="font-bold text-gray-700">Month: {new Date().toLocaleDateString('en-GB', {month: 'long', year: 'numeric'})}</h3>
              <select className="px-4 py-1.5 border border-gray-200 rounded-lg text-sm outline-none bg-white font-medium text-gray-700">
                <option>{new Date().toLocaleDateString('en-GB', {month: 'long', year: 'numeric'})}</option>
              </select>
            </div>
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 sticky top-0 shadow-sm z-10">
                <tr className="border-b border-gray-100 text-sm text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-semibold">Employee</th>
                  <th className="p-4 font-semibold">Present Days</th>
                  <th className="p-4 font-semibold">Absent Days</th>
                  <th className="p-4 font-semibold">Leave Days</th>
                  <th className="p-4 font-semibold">Total Work Days</th>
                </tr>
              </thead>
              <tbody>
                {monthlyReport.map((record, idx) => (
                  <tr key={idx} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-gray-800">{record.name}</div>
                      <div className="text-xs text-gray-500 font-mono mt-0.5">{record.empId}</div>
                    </td>
                    <td className="p-4 font-bold text-green-600">{record.present}</td>
                    <td className="p-4 font-bold text-red-500">{record.absent}</td>
                    <td className="p-4 font-bold text-purple-600">{record.leave}</td>
                    <td className="p-4 font-semibold text-gray-700">{record.total}</td>
                  </tr>
                ))}
                {monthlyReport.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-gray-500">
                      No attendance records for this month.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

      </div>

      {/* Mark Attendance Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 flex justify-end">
          <div className="w-[400px] bg-white h-full shadow-2xl animate-slide-in-right flex flex-col">
            
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-xl font-bold text-gray-800">Mark Attendance</h2>
              <button onClick={() => setIsDrawerOpen(false)} className="p-2 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <form id="attendanceForm" onSubmit={handleSave} className="space-y-6">
                
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mb-6">
                  <p className="text-sm text-blue-800 font-medium">
                    Manual attendance marking. In the future, this will be automated via PIN/RFID login at the POS.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Select Employee *</label>
                  <select required value={formData.employee} onChange={(e) => setFormData({...formData, employee: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                    <option value="">Select an employee...</option>
                    {employees.map((emp) => (
                      <option key={emp.id} value={emp.id}>
                        {emp.first_name} {emp.last_name} (EMP{String(emp.id).padStart(3, '0')})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Status *</label>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <input type="radio" name="status" value="Present" checked={formData.status === "Present"} onChange={(e) => setFormData({...formData, status: e.target.value})} className="w-4 h-4 text-blue-600" />
                      <span className="font-bold text-green-700">Present</span>
                    </label>
                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <input type="radio" name="status" value="Late" checked={formData.status === "Late"} onChange={(e) => setFormData({...formData, status: e.target.value})} className="w-4 h-4 text-blue-600" />
                      <span className="font-bold text-orange-600">Late Arrival</span>
                    </label>
                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <input type="radio" name="status" value="Absent" checked={formData.status === "Absent"} onChange={(e) => setFormData({...formData, status: e.target.value})} className="w-4 h-4 text-blue-600" />
                      <span className="font-bold text-red-600">Absent</span>
                    </label>
                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <input type="radio" name="status" value="Leave" checked={formData.status === "Leave"} onChange={(e) => setFormData({...formData, status: e.target.value})} className="w-4 h-4 text-blue-600" />
                      <span className="font-bold text-purple-600">On Leave</span>
                    </label>
                  </div>
                </div>

              </form>
            </div>

            <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-4">
              <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 py-2.5 px-4 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button type="submit" form="attendanceForm" className="flex-1 py-2.5 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 shadow-sm transition-colors">
                Save
              </button>
            </div>
            
          </div>
        </div>
      )}

    </div>
  );
}
