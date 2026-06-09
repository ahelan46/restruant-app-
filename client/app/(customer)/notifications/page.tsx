"use client";

import React, { useEffect, useState } from "react";
import { Star, CheckCircle, Clock } from "lucide-react";
import { httpClient } from "../../lib/authService";

export default function NotificationsPage() {
  const [deliveredOrders, setDeliveredOrders] = useState<any[]>([]);
  const [feedbackState, setFeedbackState] = useState<{ [orderId: string]: { rating: number; comments: string; submitted: boolean; submitting: boolean } }>({});

  useEffect(() => {
    const loadOrders = () => {
      const ordersRaw = localStorage.getItem("restaurant_live_orders");
      if (ordersRaw) {
        const orders = JSON.parse(ordersRaw);
        const delivered = orders.filter((o: any) => o.status === "delivered");
        // Sort by id descending (assuming id is timestamp)
        delivered.sort((a: any, b: any) => b.id - a.id);
        setDeliveredOrders(delivered);

        const initialFeedbackState: any = {};
        delivered.forEach((o: any) => {
          if (o.reviewed) {
            initialFeedbackState[o.id] = { submitted: true, rating: 5, comments: "" };
          } else {
            initialFeedbackState[o.id] = { submitted: false, rating: 5, comments: "", submitting: false };
          }
        });
        setFeedbackState(prev => ({ ...initialFeedbackState, ...prev }));
      }
    };
    loadOrders();
    window.addEventListener("restaurant_live_orders_updated", loadOrders);
    return () => window.removeEventListener("restaurant_live_orders_updated", loadOrders);
  }, []);

  const handleRatingChange = (orderId: string, rating: number) => {
    setFeedbackState(prev => ({
      ...prev,
      [orderId]: { ...prev[orderId], rating }
    }));
  };

  const handleCommentsChange = (orderId: string, comments: string) => {
    setFeedbackState(prev => ({
      ...prev,
      [orderId]: { ...prev[orderId], comments }
    }));
  };

  const submitFeedback = async (order: any) => {
    const state = feedbackState[order.id];
    if (!state) return;

    setFeedbackState(prev => ({
      ...prev,
      [order.id]: { ...prev[order.id], submitting: true }
    }));

    try {
      await httpClient.post("/api/feedback/", {
        order_id: String(order.id),
        customer_name: order.customerName || "Valued Customer",
        rating: state.rating,
        comments: state.comments
      });

      // Mark order as reviewed in local storage
      const ordersRaw = localStorage.getItem("restaurant_live_orders");
      if (ordersRaw) {
        const orders = JSON.parse(ordersRaw);
        const updatedOrders = orders.map((o: any) => {
          if (o.id === order.id) {
            return { ...o, reviewed: true };
          }
          return o;
        });
        localStorage.setItem("restaurant_live_orders", JSON.stringify(updatedOrders));
      }

      setFeedbackState(prev => ({
        ...prev,
        [order.id]: { ...prev[order.id], submitting: false, submitted: true }
      }));
    } catch (err) {
      console.error("Error submitting feedback:", err);
      setFeedbackState(prev => ({
        ...prev,
        [order.id]: { ...prev[order.id], submitting: false }
      }));
      alert("Failed to submit feedback. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gray-950 text-white p-6 pt-10">
        <h1 className="text-3xl font-serif font-bold mb-2">Notifications</h1>
        <p className="text-gray-400">Review your recent orders and provide feedback.</p>
      </div>

      <div className="max-w-3xl mx-auto p-4 mt-6">
        {deliveredOrders.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl shadow-sm text-center border border-gray-100">
            <CheckCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800">No new notifications</h3>
            <p className="text-gray-500 mt-2">You don't have any recent delivered orders to review.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {deliveredOrders.map(order => {
              const state = feedbackState[order.id] || { rating: 5, comments: "", submitted: false, submitting: false };
              
              return (
                <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="bg-green-50 border-b border-green-100 p-4 flex justify-between items-center">
                    <div className="flex items-center gap-2 text-green-700">
                      <CheckCircle className="w-5 h-5" />
                      <span className="font-bold">Order Delivered</span>
                    </div>
                    <span className="text-sm text-gray-500 font-medium">Order #{order.id.toString().substring(0, 8)}</span>
                  </div>
                  
                  <div className="p-5">
                    <div className="mb-4 pb-4 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-500 mb-2">Items</p>
                      <div className="flex flex-wrap gap-2">
                        {order.items.map((item: any, idx: number) => (
                          <span key={idx} className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-md font-medium">
                            {item.quantity}x {item.name}
                          </span>
                        ))}
                      </div>
                    </div>

                    {state.submitted ? (
                      <div className="text-center py-4">
                        <div className="inline-flex items-center justify-center w-12 h-12 bg-amber-100 text-amber-500 rounded-full mb-3">
                          <Star className="w-6 h-6 fill-current" />
                        </div>
                        <h4 className="font-bold text-gray-800">Thank you for your feedback!</h4>
                        <p className="text-sm text-gray-500 mt-1">We appreciate you taking the time to review your meal.</p>
                      </div>
                    ) : (
                      <div>
                        <h4 className="font-bold text-gray-800 mb-3">How was your food?</h4>
                        <div className="flex gap-2 mb-4">
                          {[1, 2, 3, 4, 5].map(star => (
                            <button 
                              key={star}
                              onClick={() => handleRatingChange(order.id, star)}
                              className={`p-1 transition-transform hover:scale-110 focus:outline-none ${star <= state.rating ? 'text-amber-500' : 'text-gray-300'}`}
                            >
                              <Star className={`w-8 h-8 ${star <= state.rating ? 'fill-current' : ''}`} />
                            </button>
                          ))}
                        </div>
                        
                        <textarea
                          placeholder="Tell us what you liked or how we can improve..."
                          value={state.comments}
                          onChange={(e) => handleCommentsChange(order.id, e.target.value)}
                          className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 bg-gray-50 resize-none h-24 mb-4"
                        ></textarea>
                        
                        <button
                          onClick={() => submitFeedback(order)}
                          disabled={state.submitting}
                          className="w-full bg-gray-900 hover:bg-black text-white font-bold py-3 rounded-xl transition-colors disabled:opacity-70"
                        >
                          {state.submitting ? 'Submitting...' : 'Submit Feedback'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
