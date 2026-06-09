"use client";

import React, { useState } from "react";
import { 
  Building2, Upload, MapPin, Receipt, Phone, Mail, Globe, Save
} from "lucide-react";

export default function RestaurantProfilePage() {
  const [formData, setFormData] = useState({
    name: "Pinesphere Restaurant",
    type: "Restaurant",
    mobile: "+91 9876543210",
    email: "info@restaurant.com",
    website: "www.restaurant.com",
    address: "123 Main Street, Phase 1",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "600001",
    gst: "33ABCDE1234F1Z5",
    fssai: "12345678901234",
    pan: "ABCDE1234F",
    receiptGst: true,
    receiptLogo: true,
    receiptName: true,
    receiptQr: true
  });

  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate save
    alert("Profile saved successfully!");
  };

  return (
    <div className="flex flex-col h-full animate-fade-in gap-6 pb-6 overflow-y-auto">
      
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
            <Building2 className="text-blue-600" size={28}/> Restaurant Profile
          </h1>
          <p className="text-sm text-gray-500 mt-1">Manage your business details, branding, and receipt settings.</p>
        </div>
        <button 
          onClick={handleSave}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors shadow-sm"
        >
          <Save size={18} /> Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column - Forms */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* General Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50">
              <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider">General Information</h3>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Restaurant Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Restaurant Type</label>
                <select name="type" value={formData.type} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                  <option>Restaurant</option>
                  <option>Cafe</option>
                  <option>Food Truck</option>
                  <option>Cloud Kitchen</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Mobile Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-2.5 text-gray-400" size={16} />
                  <input type="text" name="mobile" value={formData.mobile} onChange={handleChange} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 text-gray-400" size={16} />
                  <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Website</label>
                <div className="relative">
                  <Globe className="absolute left-3 top-2.5 text-gray-400" size={16} />
                  <input type="text" name="website" value={formData.website} onChange={handleChange} className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
              <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Address Information</h3>
              <MapPin size={18} className="text-gray-400"/>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-3">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Address</label>
                <textarea rows={2} name="address" value={formData.address} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"></textarea>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
                <input type="text" name="city" value={formData.city} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">State</label>
                <input type="text" name="state" value={formData.state} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Pincode</label>
                <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
            </div>
          </div>

          {/* Business Details */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50">
              <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Business Details</h3>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">GST Number</label>
                <input type="text" name="gst" value={formData.gst} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none uppercase font-mono text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">FSSAI Number</label>
                <input type="text" name="fssai" value={formData.fssai} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-mono text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">PAN Number</label>
                <input type="text" name="pan" value={formData.pan} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none uppercase font-mono text-sm" />
              </div>
            </div>
          </div>

        </div>

        {/* Right Column - Branding & Settings */}
        <div className="space-y-6">
          
          {/* Branding */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50">
              <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Branding</h3>
            </div>
            <div className="p-6 space-y-6">
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Restaurant Logo</label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 cursor-pointer transition-colors">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-2">
                    <Upload size={24}/>
                  </div>
                  <span className="text-sm font-medium">Click to upload logo</span>
                  <span className="text-xs text-gray-400 mt-1">PNG, JPG up to 2MB</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Invoice Logo (B&W)</label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 cursor-pointer transition-colors">
                  <Upload size={20} className="mb-2"/>
                  <span className="text-sm font-medium">Upload receipt logo</span>
                </div>
              </div>

            </div>
          </div>

          {/* Receipt Settings */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
              <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Receipt Settings</h3>
              <Receipt size={18} className="text-gray-400"/>
            </div>
            <div className="p-6 space-y-4">
              
              <label className="flex items-center justify-between cursor-pointer group">
                <span className="text-sm font-semibold text-gray-700 group-hover:text-blue-600 transition-colors">Show GST Number</span>
                <input type="checkbox" name="receiptGst" checked={formData.receiptGst} onChange={handleChange} className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
              </label>

              <label className="flex items-center justify-between cursor-pointer group">
                <span className="text-sm font-semibold text-gray-700 group-hover:text-blue-600 transition-colors">Show Restaurant Logo</span>
                <input type="checkbox" name="receiptLogo" checked={formData.receiptLogo} onChange={handleChange} className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
              </label>

              <label className="flex items-center justify-between cursor-pointer group">
                <span className="text-sm font-semibold text-gray-700 group-hover:text-blue-600 transition-colors">Print Customer Name</span>
                <input type="checkbox" name="receiptName" checked={formData.receiptName} onChange={handleChange} className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
              </label>

              <label className="flex items-center justify-between cursor-pointer group">
                <span className="text-sm font-semibold text-gray-700 group-hover:text-blue-600 transition-colors">Print QR Code (Menu/Feedback)</span>
                <input type="checkbox" name="receiptQr" checked={formData.receiptQr} onChange={handleChange} className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
              </label>

            </div>
          </div>

          {/* Business Hours Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
              <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wider">Business Hours</h3>
              <button className="text-blue-600 text-xs font-bold hover:underline">Edit</button>
            </div>
            <div className="p-4 space-y-2">
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
                <div key={day} className="flex justify-between text-sm">
                  <span className="font-medium text-gray-600">{day}</span>
                  <span className="font-semibold text-gray-800">09:00 AM - 11:00 PM</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
