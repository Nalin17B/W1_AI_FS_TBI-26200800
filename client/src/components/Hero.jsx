import React from 'react';

export default function Hero({ onReportClick, onViewTicketsClick }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-10 pt-12 text-center sm:px-6 sm:pt-16">
      <div className="mx-auto inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
        AI-Powered Triage • Google Gemini API
      </div>

      <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
        Campus Issue &amp; Support Portal
      </h1>

      <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-600 sm:text-base">
        Report IT, hostel, classroom, lab, and campus maintenance issues with photo proof—and track every ticket from submission to resolution.
      </p>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <button
          onClick={onReportClick}
          className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
        >
          Submit an Issue
        </button>
        <button
          onClick={onViewTicketsClick}
          className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          View Sample Tickets
        </button>
      </div>
    </section>
  );
}
