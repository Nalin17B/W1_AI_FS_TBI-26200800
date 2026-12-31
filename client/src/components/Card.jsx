import React from 'react';

const priorityStyles = {
  High: 'bg-red-50 text-red-700 border-red-200',
  Medium: 'bg-amber-50 text-amber-700 border-amber-200',
  Low: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

export default function Card({ ticket }) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            {ticket.category}
          </span>
          <span
            className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
              priorityStyles[ticket.priority] || priorityStyles.Low
            }`}
          >
            {ticket.priority} Priority
          </span>
        </div>

        <h3 className="mt-3 text-base font-semibold text-slate-900">{ticket.title}</h3>
        <p className="mt-1.5 text-sm text-slate-600">{ticket.description}</p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
        <span>{ticket.location}</span>
        <span className="font-medium text-blue-600">{ticket.status}</span>
      </div>
    </article>
  );
}
