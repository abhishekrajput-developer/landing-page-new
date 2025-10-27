import React from "react";

export default function StatsCard({ title, value, subtext, accent }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-slate-500 font-medium">{title}</div>
          <div className="mt-2 text-3xl font-semibold text-slate-900">{value}</div>
          <div className="mt-1 text-sm text-emerald-600 font-medium">{subtext}</div>
        </div>
        <div
          className={`h-12 w-12 rounded-lg bg-gradient-to-tr ${accent} flex items-center justify-center text-white shadow`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 opacity-90"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M3 7v10M21 7v10M7 7v10m10-10v10"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
