"use client";

import React, { useState } from "react";
import { 
  Users, ShieldCheck, Plus, X, Lock, Building2, CheckCircle2, XCircle
} from "lucide-react";

const mockUsers = [
  { id: "U1", name: "Kumar", username: "kumar_cash", role: "Cashier", branch: "Main Branch", status: "Active" },
  { id: "U2", name: "Arjun", username: "arjun_wait", role: "Waiter", branch: "Main Branch", status: "Active" },
  { id: "U3", name: "Raj", username: "raj_mgr", role: "Manager", branch: "Main Branch", status: "Active" },
  { id: "U4", name: "Vikram", username: "vikram_inv", role: "Inventory Manager", branch: "Downtown", status: "Inactive" },
];

const mockPermissionsMatrix: any = {
  "Manager": { "Billing": true, "Orders": true, "Inventory": true, "Reports": true, "Employees": true, "Settings": true },
  "Cashier": { "Billing": true, "Orders": true, "Inventory": false, "Reports": false, "Employees": false, "Settings": false },
  "Chef": { "Billing": false, "Orders": false, "Inventory": false, "Reports": false, "Employees": false, "Settings": false, "KDS": true, "KOT": true },
  "Waiter": { "Billing": false, "Orders": true, "Inventory": false, "Reports": false, "Employees": false, "Settings": false },
};

export default function UsersAndRolesPage() {
  const [activeTab, setActiveTab] = useState("users");
  const [users, setUsers] = useState(mockUsers);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  const [formData, setFormData] = useState({
    employee: "", username: "", password: "", role: "Cashier", branch: "Main Branch"
  });

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    setUsers([
      ...users, 
      { id: Date.now().toString(), name: formData.employee || "New User", username: formData.username, role: formData.role, branch: formData.branch, status: "Active" }
    ]);
    setIsDrawerOpen(false);
    setFormData({ employee: "", username: "", password: "", role: "Cashier", branch: "Main Branch" });
  };

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6 overflow-y-auto">
      
      {/* Header & Tabs */}
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
              <ShieldCheck className="text-blue-600" size={28}/> Users & Roles
            </h1>
            <p className="text-sm text-gray-500 mt-1">Manage system access, create user accounts, and define RBAC policies.</p>
          </div>
          
          <div className="flex bg-white rounded-lg p-1 border border-gray-200 w-fit">
            <button 
              onClick={() => setActiveTab("users")}
              className={`px-6 py-2 text-sm font-bold rounded-md transition-colors ${activeTab === 'users' ? 'bg-blue-50 text-blue-700' : 'text-gray-500 hover:text-gray-800'}`}
            >
              Users List
            </button>
            <button 
              onClick={() => setActiveTab("roles")}
              className={`px-6 py-2 text-sm font-bold rounded-md transition-colors ${activeTab === 'roles' ? 'bg-blue-50 text-blue-700' : 'text-gray-500 hover:text-gray-800'}`}
            >
              Roles & Permissions Matrix
            </button>
          </div>
        </div>

        {activeTab === 'users' && (
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors shadow-sm mb-1"
          >
            <Plus size={18} /> Create User
          </button>
        )}
      </div>

      {/* TAB 1: USERS LIST */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
            <Users size={18} className="text-blue-600"/>
            <h3 className="font-bold text-gray-800">System Users</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50/50">
                <tr className="border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                  <th className="p-4 font-semibold">Name</th>
                  <th className="p-4 font-semibold">Username</th>
                  <th className="p-4 font-semibold">Role</th>
                  <th className="p-4 font-semibold">Branch Access</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-bold text-gray-800">{user.name}</td>
                    <td className="p-4 font-mono text-sm text-gray-600">{user.username}</td>
                    <td className="p-4">
                      <span className="bg-blue-50 text-blue-700 border border-blue-100 px-2 py-1 rounded-md text-xs font-bold">{user.role}</span>
                    </td>
                    <td className="p-4 text-sm font-medium text-gray-600 flex items-center gap-2">
                      <Building2 size={14} className="text-gray-400"/> {user.branch}
                    </td>
                    <td className="p-4">
                      {user.status === 'Active' 
                        ? <span className="bg-green-100 text-green-700 px-2 py-1 rounded-md text-xs font-bold">Active</span>
                        : <span className="bg-red-100 text-red-700 px-2 py-1 rounded-md text-xs font-bold">Inactive</span>
                      }
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-3">
                        <button className="text-blue-600 font-medium text-sm hover:underline">Edit</button>
                        <button className="text-gray-500 font-medium text-sm hover:text-gray-800">Reset Pwd</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: ROLES MATRIX */}
      {activeTab === 'roles' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {Object.entries(mockPermissionsMatrix).map(([role, perms]:any, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                <h3 className="font-bold text-gray-800 text-lg">{role}</h3>
                <button className="text-blue-600 text-xs font-bold hover:underline">Edit Policy</button>
              </div>
              <div className="p-0">
                <table className="w-full text-left">
                  <tbody>
                    {Object.entries(perms).map(([perm, hasAccess]:any, pIdx) => (
                      <tr key={pIdx} className="border-b border-gray-50">
                        <td className="p-3 pl-4 text-sm font-medium text-gray-700">{perm}</td>
                        <td className="p-3 pr-4 text-right">
                          {hasAccess ? (
                            <CheckCircle2 size={18} className="text-green-500 ml-auto"/>
                          ) : (
                            <XCircle size={18} className="text-gray-300 ml-auto"/>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add User Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 flex justify-end">
          <div className="w-[400px] bg-white h-full shadow-2xl animate-slide-in-right flex flex-col">
            
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h2 className="text-xl font-bold text-gray-800">Create System User</h2>
              <button onClick={() => setIsDrawerOpen(false)} className="p-2 hover:bg-gray-200 rounded-full text-gray-500 transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              <form id="userForm" onSubmit={handleCreateUser} className="space-y-6">
                
                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mb-2">
                  <p className="text-xs text-blue-800 font-medium">
                    Link this system account to an existing employee profile to grant them POS access.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Employee *</label>
                  <select required value={formData.employee} onChange={(e) => setFormData({...formData, employee: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                    <option value="">Select an employee...</option>
                    <option>Suresh (Waiter)</option>
                    <option>Anita (Cashier)</option>
                    <option>Vikram (Chef)</option>
                  </select>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Username *</label>
                  <input required type="text" placeholder="e.g. suresh_123" value={formData.username} onChange={(e) => setFormData({...formData, username: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-mono" />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Password *</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-2.5 text-gray-400" size={16} />
                    <input required type="password" placeholder="********" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-mono" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Role *</label>
                    <select required value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                      <option>Manager</option>
                      <option>Cashier</option>
                      <option>Waiter</option>
                      <option>Chef</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Branch *</label>
                    <select required value={formData.branch} onChange={(e) => setFormData({...formData, branch: e.target.value})} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                      <option>Main Branch</option>
                      <option>Downtown</option>
                    </select>
                  </div>
                </div>

              </form>
            </div>

            <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-4">
              <button type="button" onClick={() => setIsDrawerOpen(false)} className="flex-1 py-2.5 px-4 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button type="submit" form="userForm" className="flex-1 py-2.5 px-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-sm transition-colors">
                Create User
              </button>
            </div>
            
          </div>
        </div>
      )}

    </div>
  );
}
