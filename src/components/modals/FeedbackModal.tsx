import React, { useState } from 'react';
import { X, Star, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const FeedbackModal: React.FC = () => {
  const {
    selectedSession,
    setSelectedSession,
    isFeedbackModalOpen,
    setIsFeedbackModalOpen,
    completeSession
  } = useApp();

  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isFeedbackModalOpen || !selectedSession) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    completeSession(selectedSession.id, rating, review.trim() || 'Great skill swap session!');
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setIsFeedbackModalOpen(false);
      setSelectedSession(null);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div
        className="relative w-full max-w-md rounded-2xl border shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        style={{
          backgroundColor: 'var(--color-card-bg)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-primary-text)'
        }}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: 'var(--color-border-subtle)' }}>
          <h3 className="font-semibold text-base">Complete Session & Leave Review</h3>
          <button
            onClick={() => setIsFeedbackModalOpen(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {isSuccess ? (
            <div className="py-8 text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400 flex items-center justify-center mx-auto mb-3">
                <Check className="w-6 h-6 stroke-[3]" />
              </div>
              <h4 className="text-base font-bold">Session Completed!</h4>
              <p className="text-xs text-slate-500 mt-1">
                Your feedback has been recorded and added to {selectedSession.partner.name}'s peer reviews.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b" style={{ borderColor: 'var(--color-border-subtle)' }}>
                <img
                  src={selectedSession.partner.avatar}
                  alt={selectedSession.partner.name}
                  className="w-11 h-11 rounded-full object-cover border"
                  style={{ borderColor: 'var(--color-border)' }}
                />
                <div>
                  <h4 className="font-semibold text-sm">{selectedSession.partner.name}</h4>
                  <p className="text-xs text-slate-500">{selectedSession.skill}</p>
                </div>
              </div>

              {/* Star Rating */}
              <div className="text-center py-2">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2">
                  How was your peer learning experience?
                </label>
                <div className="flex items-center justify-center gap-2">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      className="p-1 transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          (hoverRating || rating) >= star
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300 dark:text-slate-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <span className="text-xs font-medium text-amber-600 dark:text-amber-400 mt-1 block">
                  {rating === 5 ? 'Excellent & Insightful' : rating === 4 ? 'Very Helpful' : rating === 3 ? 'Good' : 'Needs Improvement'}
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Share your feedback / review
                </label>
                <textarea
                  rows={3}
                  value={review}
                  onChange={e => setReview(e.target.value)}
                  placeholder="e.g. Great session! Very patient with code explanations and gave clear practice tasks..."
                  className="w-full p-2.5 rounded-lg border text-xs outline-none"
                  style={{
                    backgroundColor: 'var(--color-input)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-primary-text)'
                  }}
                  required
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsFeedbackModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-medium border text-slate-700 dark:text-slate-300 hover:bg-slate-100"
                  style={{ borderColor: 'var(--color-border)' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg text-xs font-semibold text-white shadow-xs"
                  style={{ backgroundColor: 'var(--color-teal)' }}
                >
                  Submit & Complete
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
