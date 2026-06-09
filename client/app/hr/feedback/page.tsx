"use client";

import React, { useEffect, useState } from "react";
import { Star, MessageSquare, Clock, Filter, Search, User } from "lucide-react";
import { httpClient } from "../../lib/authService";

export default function CustomerFeedbackPage() {
  const [feedbacks, setFeedbacks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      const response = await httpClient.get("/api/feedback/");
      setFeedbacks(response.data);
    } catch (err) {
      console.error("Failed to fetch feedbacks", err);
    } finally {
      setLoading(false);
    }
  };

  const filteredFeedbacks = feedbacks.filter(f => 
    f.customer_name?.toLowerCase().includes(searchQuery.toLowerCase()) || 
    f.order_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.comments?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full animate-fade-in relative z-0 pb-10">
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-blue-50/50 to-transparent -z-10 pointer-events-none"></div>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Customer Feedback</h1>
          <p className="text-slate-500 mt-2 font-medium text-lg">Review what your customers are saying about their meals.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-3 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
            <input
              type="text"
              placeholder="Search feedback..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none w-64 text-sm font-medium transition-all shadow-sm"
            />
          </div>
          <button className="bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-sm">
            <Filter size={18} /> Filter by Rating
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
            <MessageSquare size={24} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase">Total Reviews</p>
            <p className="text-3xl font-extrabold text-slate-800">{feedbacks.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center">
            <Star className="fill-current" size={24} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase">Average Rating</p>
            <p className="text-3xl font-extrabold text-slate-800">
              {feedbacks.length > 0 
                ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1) 
                : "0.0"}
            </p>
          </div>
        </div>
      </div>

      {/* Feedback List */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-slate-500">Loading feedback...</div>
        ) : filteredFeedbacks.length === 0 ? (
          <div className="p-8 text-center text-slate-500">No feedback found.</div>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4 font-bold text-slate-600">Customer</th>
                <th className="p-4 font-bold text-slate-600">Rating</th>
                <th className="p-4 font-bold text-slate-600">Comments</th>
                <th className="p-4 font-bold text-slate-600">Order ID</th>
                <th className="p-4 font-bold text-slate-600 text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredFeedbacks.map((feedback) => (
                <tr key={feedback.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold">
                        {feedback.customer_name ? feedback.customer_name[0].toUpperCase() : 'U'}
                      </div>
                      <span className="font-bold text-slate-800">{feedback.customer_name || 'Anonymous'}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} className={i < feedback.rating ? "fill-current" : "text-slate-300"} />
                      ))}
                    </div>
                  </td>
                  <td className="p-4 text-slate-600 max-w-md">
                    {feedback.comments || <span className="italic text-slate-400">No comments provided.</span>}
                  </td>
                  <td className="p-4 font-medium text-slate-500">
                    #{feedback.order_id.substring(0, 8)}
                  </td>
                  <td className="p-4 text-right text-sm font-medium text-slate-500">
                    {new Date(feedback.created_at).toLocaleDateString()} {new Date(feedback.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
