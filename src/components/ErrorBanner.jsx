import React from 'react';

/**
 * A beautiful, premium ErrorBanner component for API loading failures.
 * Displays a friendly message and a retry button to re-fetch the data.
 */
export default function ErrorBanner({ error, onRetry }) {
  return (
    <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 md:p-8 my-6 flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-5 shadow-sm max-w-2xl mx-auto">
      {/* Icon Wrapper */}
      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
        <svg
          className="w-6 h-6 animate-pulse"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      </div>

      {/* Message and Actions */}
      <div className="flex-1 text-center md:text-left">
        <h3 className="text-lg font-bold text-gray-900 mb-1">
          Unable to Load Internships
        </h3>
        <p className="text-sm text-gray-600 mb-4 leading-relaxed">
          {error?.message ||
            "We encountered a network error while fetching the latest internship posts. Please check your internet connection or try again."}
        </p>

        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 active:bg-rose-800 rounded-xl transition-all shadow-sm hover:shadow active:scale-95 duration-150 cursor-pointer"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
              />
            </svg>
            Try Again
          </button>
        )}
      </div>
    </div>
  );
}
