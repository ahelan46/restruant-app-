"use client";

import React, { useState } from "react";
import { Star, Send, CheckCircle2, MessageSquareText } from "lucide-react";
import { toast } from "react-hot-toast";
import { httpClient } from "../../lib/authService";

export default function CustomerFeedbackPage() {
  const [rating, setRating] = useState<number>(0);
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const [name, setName] = useState("");
  const [comments, setComments] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      toast.error("Please provide a rating before submitting.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        order_id: `FB-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
        customer_name: name.trim() || "Anonymous",
        rating,
        comments: comments.trim()
      };

      await httpClient.post("/api/feedback/", payload);
      setIsSuccess(true);
      toast.success("Thank you for your feedback!");
    } catch (error) {
      console.error("Feedback submission error:", error);
      toast.error("Failed to submit feedback. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center p-6 text-center animate-in fade-in duration-500">
        <div className="mb-6 rounded-full bg-emerald-500/10 p-6">
          <CheckCircle2 className="h-16 w-16 text-emerald-500" />
        </div>
        <h1 className="mb-4 font-serif text-3xl font-bold text-white">Thank You!</h1>
        <p className="mb-8 max-w-md text-gray-400">
          We appreciate your feedback. It helps us serve you better and maintain our high standards.
        </p>
        <button
          onClick={() => {
            setIsSuccess(false);
            setRating(0);
            setName("");
            setComments("");
          }}
          className="rounded-full bg-gray-800 px-8 py-3 font-semibold text-white transition-colors hover:bg-gray-700"
        >
          Submit Another Review
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl p-6 py-12 lg:px-8 animate-in fade-in duration-300">
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
          <MessageSquareText size={24} />
        </div>
        <h1 className="font-serif text-3xl font-bold text-white tracking-tight sm:text-4xl">
          How was your experience?
        </h1>
        <p className="mt-4 text-gray-400">
          Your feedback is invaluable. Let us know how we did today!
        </p>
      </div>

      <div className="rounded-3xl border border-gray-800 bg-gray-900/50 p-6 backdrop-blur-xl sm:p-10 shadow-xl">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Rating Section */}
          <div className="flex flex-col items-center space-y-4">
            <label className="text-sm font-bold uppercase tracking-widest text-gray-500">
              Select Rating
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="transition-transform hover:scale-110 focus:outline-none"
                >
                  <Star
                    size={40}
                    className={`transition-colors duration-200 ${
                      (hoveredRating || rating) >= star
                        ? "fill-amber-500 text-amber-500"
                        : "text-gray-700"
                    }`}
                  />
                </button>
              ))}
            </div>
            <p className="text-sm font-medium text-amber-500 h-5">
              {rating === 1 && "Poor"}
              {rating === 2 && "Fair"}
              {rating === 3 && "Good"}
              {rating === 4 && "Very Good"}
              {rating === 5 && "Excellent!"}
            </p>
          </div>

          <div className="h-px w-full bg-gray-800" />

          {/* Form Fields */}
          <div className="space-y-5">
            <div>
              <label htmlFor="name" className="mb-2 block text-xs font-bold uppercase tracking-widest text-gray-500">
                Your Name (Optional)
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Jane Doe"
                className="w-full rounded-xl border border-gray-800 bg-gray-950 px-4 py-3 text-sm font-medium text-white transition-all focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 shadow-inner placeholder:text-gray-600 outline-none"
              />
            </div>

            <div>
              <label htmlFor="comments" className="mb-2 block text-xs font-bold uppercase tracking-widest text-gray-500">
                Any Comments?
              </label>
              <textarea
                id="comments"
                rows={4}
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Tell us what you loved or what we can improve..."
                className="w-full resize-none rounded-xl border border-gray-800 bg-gray-950 px-4 py-3 text-sm font-medium text-white transition-all focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 shadow-inner placeholder:text-gray-600 outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting || rating === 0}
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 py-3.5 px-4 text-sm font-bold text-gray-950 transition-all hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50 shadow-lg shadow-amber-500/20"
          >
            {isSubmitting ? "Submitting..." : "Submit Feedback"}
            {!isSubmitting && <Send size={16} className="transition-transform group-hover:translate-x-1" />}
          </button>
        </form>
      </div>
    </div>
  );
}
