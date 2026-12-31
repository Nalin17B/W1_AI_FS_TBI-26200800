import React from 'react';

export default function Navbar({ activePage, setActivePage }) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <button
          onClick={() => setActivePage('home')}
          className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
            CS
          </span>
          CampusSupport
        </button>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 sm:flex">
          <button
            onClick={() => setActivePage('home')}
            className={activePage === 'home' ? 'text-blue-600' : 'hover:text-slate-900'}
          >
            Home
          </button>
          <button
            onClick={() => setActivePage('report')}
            className={activePage === 'report' ? 'text-blue-600' : 'hover:text-slate-900'}
          >
            Report Issue
          </button>
          <button
            onClick={() => setActivePage('home')}
            className="hover:text-slate-900"
          >
            Track Ticket
          </button>
        </nav>

        <button
          onClick={() => setActivePage('report')}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
        >
          New Ticket
        </button>
      </div>
    </header>
  );
}
