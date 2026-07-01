"use client";

import React, { useState, useEffect } from "react";
import {
  Search, Plus, X, Users, UserCheck, UserX, UserMinus,
  Phone, Mail, MapPin, Calendar, Briefcase, ChevronRight, CheckCircle2, XCircle, Lock
} from "lucide-react";
import { httpClient } from "../../../lib/authService";

const mockPermissions: any = {
  "Waiter": { "Create Orders": true, "View Tables": true, "View KDS": true, "Manage Inventory": false, "View Financial Reports": false },
  "Cashier": { "Create Orders": true, "View Tables": true, "View KDS": true, "Manage Inventory": false, "View Financial Reports": false, "Billing & Payments": true },
  "Chef": { "Create Orders": false, "View Tables": false, "View KDS": true, "Manage Inventory": true, "View Financial Reports": false },
  "Inventory Manager": { "Create Orders": false, "View Tables": false, "View KDS": false, "Manage Inventory": true, "View Financial Reports": false },
  "Manager": { "Create Orders": true, "View Tables": true, "View KDS": true, "Manage Inventory": true, "View Financial Reports": true },
};

export default function StaffPage() {
  const [staff, setStaff] = useState<any[]>([]);
  const [summary, setSummary] = useState({ total: 0, present: 0, on_leave: 0, new_this_month: 0, inactive: 0 });
  const [loading, setLoading] = useState(true);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<any | null>(null);
  const [activeTab, setActiveTab] = useState<'employee' | 'manager'>('employee');
  const [searchQuery, setSearchQuery] = useState("");

  // Form State
  const [formData, setFormData] = useState({
    name: "", mobile: "", email: "", password: "", role: "Manager", branch: "Main Branch", date: "", address: "", district: "", city: "", photo_url: ""
  });
  const [editingId, setEditingId] = useState<number | null>(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await httpClient.get("/api/hr/employees/directory_data/");
      setStaff(response.data.employees);
      setSummary(response.data.summary);
    } catch (error) {
      console.error("Failed to fetch staff data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    const nameParts = formData.name.trim().split(" ");
    const firstName = nameParts[0] || "Unknown";
    const lastName = nameParts.slice(1).join(" ").trim() || ".";

    try {
      const payload = {
        first_name: firstName,
        last_name: lastName,
        role: formData.role,
        branch: formData.branch,
        phone: formData.mobile,
        email: formData.email,
        ...(formData.password ? { password: formData.password } : {}),
        photo_url: formData.photo_url,
        address: formData.address,
        district: formData.district,
        city: formData.city,
        department: formData.role === 'Kitchen' ? 'Kitchen' : 'Service',
      };

      if (editingId) {
        await httpClient.patch(`/api/hr/employees/${editingId}/`, payload);
      } else {
        await httpClient.post("/api/hr/employees/", payload);
      }

      await fetchData();
      setIsDrawerOpen(false);
      setFormData({
        name: "", mobile: "", email: "", password: "", role: activeTab === 'manager' ? 'Manager' : 'Waiter', branch: "Main Branch", date: "", address: "", district: "", city: "", photo_url: ""
      });
      setEditingId(null);
    } catch (error: any) {
      console.error("Failed to save employee:", error);
      const errorMsg = error.response?.data?.error || "Failed to save employee. Please check the inputs.";
      alert(errorMsg);
    }
  };

  const getStatusBadge = (emp: any) => {
    if (!emp.is_active) {
      return <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">Inactive</span>;
    }
    if (emp.attendance_status === 'Leave') {
      return <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">On Leave</span>;
    }
    return <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">Active</span>;
  };

  const getFullName = (emp: any) => `${emp.first_name} ${emp.last_name}`;

  const filteredStaff = staff.filter(emp => {
    const isManager = emp.role.toLowerCase().includes('manager');
    const matchesTab = activeTab === 'manager' ? isManager : !isManager;
    const fullName = getFullName(emp).toLowerCase();
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = fullName.includes(searchLower) || (emp.display_id && emp.display_id.toLowerCase().includes(searchLower));

    return matchesTab && matchesSearch;
  });

  if (loading) {
    return <div className="p-8 flex justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div></div>;
  }

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">

      {/* Dashboard Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">Total Employees</p>
            <p className="text-2xl font-bold text-gray-800">{summary.total}</p>
          </div>
          <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600"><Users size={24} /></div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">Active Staff</p>
            <p className="text-2xl font-bold text-green-600">{summary.total - summary.inactive}</p>
          </div>
          <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600"><UserCheck size={24} /></div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">On Leave</p>
            <p className="text-2xl font-bold text-orange-600">{summary.on_leave}</p>
          </div>
          <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center text-orange-600"><UserMinus size={24} /></div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
          <div>
            <p className="text-sm font-semibold text-gray-500 mb-1">Inactive</p>
            <p className="text-2xl font-bold text-red-600">{summary.inactive}</p>
          </div>
          <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-600"><UserX size={24} /></div>
        </div>
      </div>

      {/* Header & Actions */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Staff Management</h1>
          <p className="text-sm text-gray-500 mt-1">Manage employee profiles, roles, and branch assignments.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by name or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:border-blue-500 outline-none w-64 text-sm"
            />
          </div>
          <button
            onClick={() => {
              setFormData({
                name: "", mobile: "", email: "", password: "", photo_url: "", role: activeTab === 'manager' ? 'Manager' : 'Waiter', branch: "Main Branch", date: "", address: "", district: "", city: ""
              });
              setEditingId(null);
              setIsDrawerOpen(true);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors"
          >
            <Plus size={18} /> {activeTab === 'manager' ? 'Add Manager' : 'Add Employee'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 gap-6">
        <button
          onClick={() => setActiveTab('employee')}
          className={`pb-3 font-medium text-sm border-b-2 transition-colors ${activeTab === 'employee' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
        >
          Employees
        </button>
        <button
          onClick={() => setActiveTab('manager')}
          className={`pb-3 font-medium text-sm border-b-2 transition-colors ${activeTab === 'manager' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
        >
          Managers
        </button>
      </div>

      <div className="flex flex-1 gap-6 relative">
        {/* Main Staff List */}
        <div className={`flex-1 flex flex-col bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 ${selectedStaff ? 'mr-[500px]' : ''}`}>

          <div className="flex-1 overflow-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 sticky top-0 shadow-sm z-10">
                <tr className="border-b border-gray-100 text-sm text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-semibold">Employee</th>
                  <th className="p-4 font-semibold">Role</th>
                  <th className="p-4 font-semibold">Branch</th>
                  <th className="p-4 font-semibold w-1/4">Location</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStaff.map(emp => (
                  <tr
                    key={emp.id}
                    onClick={() => setSelectedStaff(emp)}
                    className={`border-b border-gray-50 hover:bg-blue-50/50 cursor-pointer transition-colors ${selectedStaff?.id === emp.id ? 'bg-blue-50/80' : ''}`}
                  >
                    <td className="p-4 flex gap-3 items-center">
                      <div className="w-10 h-10 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center font-bold">
                        {emp.first_name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-gray-800">{getFullName(emp)}</div>
                        <div className="text-xs text-gray-500 font-mono mt-0.5">{emp.display_id}</div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-sm font-semibold text-gray-700 bg-gray-100 px-2 py-1 rounded-md">{emp.role}</span>
                    </td>
                    <td className="p-4 text-gray-600 font-medium">{emp.branch}</td>
                    <td className="p-4 text-gray-500 text-sm leading-tight max-w-[200px] truncate" title={[emp.address, emp.city, emp.district].filter(Boolean).join(', ')}>
                      {[emp.address, emp.city, emp.district].filter(Boolean).join(', ') || '-'}
                    </td>
                    <td className="p-4">{getStatusBadge(emp)}</td>
                    <td className="p-4 text-right">
                      <button className="text-blue-600 font-medium text-sm flex items-center gap-1 ml-auto">
                        View <ChevronRight size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredStaff.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-gray-500">
                      No employees found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Employee Drawer */}
        {isDrawerOpen && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 flex justify-end">
            <div className="w-[500px] bg-white h-full shadow-2xl animate-slide-in-right flex flex-col">

              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h2 className="text-xl font-bold text-gray-800">{activeTab === 'manager' ? 'Add New Manager' : 'Add New Employee'}</h2>
                <button onClick={() => setIsDrawerOpen(false)} className="p-2 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <form id="empForm" onSubmit={handleSave} className="space-y-6">

                  <div className="flex justify-center mb-6">
                    <label className="w-24 h-24 bg-gray-100 border-2 border-dashed border-gray-300 rounded-full flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-50 transition-colors relative overflow-hidden">
                      {formData.photo_url ? (
                        <img src={formData.photo_url} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        <>
                          <Plus size={24} />
                          <span className="text-xs mt-1 font-medium">Photo</span>
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              setFormData({ ...formData, photo_url: reader.result as string });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Employee Name *</label>
                    <input required type="text" placeholder="e.g. Arjun Kumar" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Mobile Number *</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-2.5 text-gray-400" size={16} />
                        <input required type="text" placeholder="Phone" value={formData.mobile} onChange={(e) => setFormData({ ...formData, mobile: e.target.value })} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-2.5 text-gray-400" size={16} />
                        <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-2.5 text-gray-400" size={16} />
                        <input type="password" placeholder="Password (Optional)" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Role *</label>
                      <select required value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                        <option value="Manager">Manager</option>
                        <option value="Cashier">Cashier</option>
                        <option value="Waiter">Waiter</option>
                        <option value="Kitchen">Chef / Kitchen Staff</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Branch *</label>
                      <input required type="text" placeholder="e.g. Main Branch" value={formData.branch} onChange={(e) => setFormData({ ...formData, branch: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Joining Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-2.5 text-gray-400" size={16} />
                      <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm text-gray-600" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Address</label>
                    <div className="relative mb-4">
                      <MapPin className="absolute left-3 top-3 text-gray-400" size={16} />
                      <textarea rows={2} placeholder="Full address" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"></textarea>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">District</label>
                        <input type="text" placeholder="e.g. Coimbatore" value={formData.district} onChange={(e) => setFormData({ ...formData, district: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
                        <input type="text" placeholder="e.g. Tamil Nadu" value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                      </div>
                    </div>
                  </div>

                </form>
              </div>

              <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-4">
                <button type="button" onClick={() => { setIsDrawerOpen(false); setEditingId(null); }} className="flex-1 py-2.5 px-4 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button type="submit" form="empForm" className="flex-1 py-2.5 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 shadow-sm transition-colors">
                  {editingId ? 'Update Profile' : (activeTab === 'manager' ? 'Save Manager' : 'Save Employee')}
                </button>
              </div>

            </div>
          </div>
        )}

        {/* Employee Profile Drawer */}
        <div className={`fixed top-24 right-6 bottom-6 w-[500px] bg-white rounded-2xl shadow-xl border border-gray-100 transform transition-transform duration-300 z-20 flex flex-col ${selectedStaff && !isDrawerOpen ? 'translate-x-0' : 'translate-x-[120%]'}`}>
          {selectedStaff && (
            <>
              {/* Profile Header */}
              <div className="p-6 border-b border-gray-100 bg-gray-50 rounded-t-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <Briefcase size={120} />
                </div>

                <div className="flex justify-between items-start relative z-10">
                  <div className="flex gap-4 items-center">
                    <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold shadow-sm">
                      {selectedStaff.first_name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800">{getFullName(selectedStaff)}</h3>
                      <div className="text-sm font-mono text-gray-500 mt-0.5">{selectedStaff.display_id} • {selectedStaff.branch}</div>
                    </div>
                  </div>
                  <button onClick={() => setSelectedStaff(null)} className="p-1.5 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                    <X size={20} />
                  </button>
                </div>

                <div className="mt-6 flex justify-between items-center relative z-10">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold">{selectedStaff.role}</span>
                  {getStatusBadge(selectedStaff)}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6 bg-white space-y-8">

                {/* Stats */}
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">Work Statistics (This Month)</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-center">
                      <p className="text-xs font-semibold text-gray-500 mb-1">Status Today</p>
                      <p className="text-lg font-bold text-gray-800">{selectedStaff.attendance_status}</p>
                    </div>
                    <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100 text-center">
                      <p className="text-xs font-semibold text-yellow-700 mb-1">Performance</p>
                      <p className="text-lg font-bold text-yellow-800">⭐ {selectedStaff.performance_score}</p>
                    </div>
                  </div>
                </div>

                {/* Contact */}
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">Contact Details</h4>
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-3 text-sm text-gray-700">
                    <div className="flex items-center gap-3"><Phone size={16} className="text-gray-400" /> {selectedStaff.phone || "Not Provided"}</div>
                    <div className="flex items-center gap-3"><Mail size={16} className="text-gray-400" /> {selectedStaff.email}</div>
                  </div>
                </div>

                {/* Permissions Preview */}
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 border-b border-gray-100 pb-2">Assigned Permissions</h4>
                  <div className="space-y-2">
                    {mockPermissions[selectedStaff.role] && Object.entries(mockPermissions[selectedStaff.role]).map(([perm, hasAccess]: any, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-sm">
                        {hasAccess ? (
                          <CheckCircle2 size={16} className="text-green-500" />
                        ) : (
                          <XCircle size={16} className="text-red-300" />
                        )}
                        <span className={hasAccess ? 'text-gray-800 font-medium' : 'text-gray-400'}>{perm}</span>
                      </div>
                    ))}
                    {!mockPermissions[selectedStaff.role] && (
                      <div className="text-sm text-gray-500 italic">No permissions defined for this role.</div>
                    )}
                  </div>
                  <button className="text-blue-600 text-sm font-bold mt-4 hover:underline">Manage full roles & permissions &rarr;</button>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="p-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    setFormData({
                      name: `${selectedStaff.first_name} ${selectedStaff.last_name}`,
                      mobile: selectedStaff.phone || "",
                      email: selectedStaff.email || "",
                      password: "", // Leave blank on edit unless they want to change
                      role: selectedStaff.role || "Waiter",
                      branch: selectedStaff.branch || "Main Branch",
                      date: selectedStaff.hire_date || "",
                      address: selectedStaff.address || "",
                      district: selectedStaff.district || "",
                      city: selectedStaff.city || "",
                      photo_url: selectedStaff.photo_url || ""
                    });
                    setEditingId(selectedStaff.id);
                    setIsDrawerOpen(true);
                  }}
                  className="flex items-center justify-center gap-2 py-3 bg-white border border-gray-200 hover:bg-gray-100 rounded-xl text-sm font-bold text-gray-700 transition-colors shadow-sm"
                >
                  Edit Profile
                </button>
                <button className="flex items-center justify-center gap-2 py-3 bg-white border border-gray-200 hover:bg-gray-100 rounded-xl text-sm font-bold text-red-600 transition-colors shadow-sm">
                  Deactivate
                </button>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
