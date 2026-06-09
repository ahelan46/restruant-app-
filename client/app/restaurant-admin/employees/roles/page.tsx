"use client";

import React, { useState } from "react";
import { 
  ShieldCheck, Check, X, ShieldAlert, Plus, Shield
} from "lucide-react";

// --- MOCK DATA ---
const mockRoles = [
  { id: "R1", name: "Restaurant Owner", users: 1, type: "System" },
  { id: "R2", name: "Branch Manager", users: 2, type: "Custom" },
  { id: "R3", name: "Cashier", users: 5, type: "Custom" },
  { id: "R4", name: "Waiter", users: 15, type: "Custom" },
  { id: "R5", name: "Chef", users: 8, type: "Custom" },
  { id: "R6", name: "Inventory Manager", users: 2, type: "Custom" },
];

const mockPermissionsList = [
  { category: "POS & Orders", perms: ["Create Orders", "Edit Orders", "Cancel Orders", "Apply Discounts", "Split Bills"] },
  { category: "Kitchen & KDS", perms: ["View KDS", "Mark Order Ready", "View KOTs", "Cancel KOT"] },
  { category: "Inventory & Stock", perms: ["View Stock", "Add Stock", "Adjust Stock", "Create PO", "Receive GRN"] },
  { category: "Admin & Reports", perms: ["View Dashboard", "View Financial Reports", "Manage Employees", "Manage Menu", "Export Data"] },
];

export default function RolesPage() {
  const [selectedRole, setSelectedRole] = useState(mockRoles[2]); // Cashier selected by default

  const hasPermission = (role: string, perm: string) => {
    // Mock logic for demo
    if (role === "Restaurant Owner") return true;
    if (role === "Cashier") {
      return ["Create Orders", "Edit Orders", "Apply Discounts", "Split Bills", "View KDS"].includes(perm);
    }
    if (role === "Waiter") {
      return ["Create Orders", "View KDS"].includes(perm);
    }
    if (role === "Chef") {
      return ["View KDS", "Mark Order Ready", "View KOTs"].includes(perm);
    }
    if (role === "Inventory Manager") {
      return ["View Stock", "Add Stock", "Adjust Stock", "Create PO", "Receive GRN"].includes(perm);
    }
    return false;
  };

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6">
      
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
            <ShieldCheck className="text-blue-600" size={28}/> Roles & Permissions
          </h1>
          <p className="text-sm text-gray-500 mt-1">Control access to different modules of the POS based on employee roles.</p>
        </div>
        <div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-colors shadow-sm">
            <Plus size={18} /> Create Custom Role
          </button>
        </div>
      </div>

      <div className="flex flex-1 gap-6">
        
        {/* Roles List Sidebar */}
        <div className="w-80 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gray-50">
            <h3 className="font-bold text-gray-700">Defined Roles</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {mockRoles.map(role => (
              <button 
                key={role.id}
                onClick={() => setSelectedRole(role)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  selectedRole.id === role.id 
                    ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500 shadow-sm' 
                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="font-bold text-gray-800">{role.name}</span>
                  {role.type === 'System' && (
                    <ShieldAlert size={14} className="text-purple-500" />
                  )}
                </div>
                <div className="text-xs font-medium text-gray-500 flex items-center gap-1">
                  {role.users} {role.users === 1 ? 'Employee' : 'Employees'} Assigned
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Permissions Checklist Area */}
        <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
          
          <div className="p-6 border-b border-gray-100 bg-blue-50/30 flex justify-between items-center relative overflow-hidden">
            <div className="absolute right-0 top-0 p-4 opacity-5">
              <Shield size={100}/>
            </div>
            <div className="relative z-10">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                {selectedRole.name} Permissions
              </h2>
              <p className="text-sm text-gray-500 mt-1">Check or uncheck the boxes below to modify access for all {selectedRole.name.toLowerCase()}s.</p>
            </div>
            {selectedRole.type !== 'System' && (
              <button className="relative z-10 bg-gray-800 hover:bg-gray-900 text-white px-6 py-2 rounded-lg font-bold text-sm shadow-sm transition-colors">
                Save Changes
              </button>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-8">
            {selectedRole.type === 'System' && (
              <div className="mb-6 bg-purple-50 border border-purple-100 p-4 rounded-xl flex items-start gap-3">
                <ShieldAlert className="text-purple-600 shrink-0 mt-0.5" size={20}/>
                <p className="text-sm font-medium text-purple-900">
                  This is a master System Role. All permissions are granted by default and cannot be removed. To create restricted roles, click "Create Custom Role".
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {mockPermissionsList.map((category, idx) => (
                <div key={idx} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden">
                  <div className="p-3 bg-gray-100 border-b border-gray-200">
                    <h3 className="font-bold text-gray-700 uppercase tracking-wider text-xs">{category.category}</h3>
                  </div>
                  <div className="p-4 space-y-4">
                    {category.perms.map((perm, pIdx) => {
                      const hasPerm = hasPermission(selectedRole.name, perm);
                      return (
                        <label 
                          key={pIdx} 
                          className={`flex items-center justify-between group cursor-pointer ${selectedRole.type === 'System' ? 'opacity-70 pointer-events-none' : ''}`}
                        >
                          <span className={`text-sm font-semibold ${hasPerm ? 'text-gray-800' : 'text-gray-500 group-hover:text-gray-700'}`}>
                            {perm}
                          </span>
                          <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${
                            hasPerm ? 'bg-blue-600 border-blue-600' : 'bg-white border-gray-300 group-hover:border-blue-400'
                          }`}>
                            {hasPerm && <Check size={14} className="text-white font-bold"/>}
                          </div>
                        </label>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
