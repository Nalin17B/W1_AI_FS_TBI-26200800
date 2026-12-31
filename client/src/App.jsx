import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Card from './components/Card';
import Footer from './components/Footer';

const SAMPLE_TICKETS = [
  {
    id: 'TKT-101',
    title: 'Lab 3 Wi-Fi dropping every 10 minutes',
    category: 'IT',
    priority: 'High',
    status: 'In Progress',
    location: 'CS Block • Lab 3',
    description: 'Multiple systems lose internet connectivity during practical sessions near the back row.',
  },
  {
    id: 'TKT-102',
    title: 'Projector HDMI port not detected',
    category: 'Classroom',
    priority: 'Medium',
    status: 'Open',
    location: 'Main Building • Room 204',
    description: 'Ceiling projector powers on normally but shows No Signal when connected via HDMI.',
  },
  {
    id: 'TKT-103',
    title: 'Corridor tubelight flickering at night',
    category: 'Hostel',
    priority: 'Low',
    status: 'Assigned',
    location: 'Hostel B • 2nd Floor',
    description: 'Fluorescent tube outside rooms 212–214 flickers continuously after 7 PM.',
  },
];

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    category: 'IT',
    priority: 'Medium',
    description: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <main className="flex-1">
        {activePage === 'home' ? (
          <>
            <Hero
              onReportClick={() => setActivePage('report')}
              onViewTicketsClick={() =>
                document.getElementById('sample-tickets')?.scrollIntoView({ behavior: 'smooth' })
              }
            />

            <section id="sample-tickets" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
              <div className="mb-6 flex items-end justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">Sample Campus Tickets</h2>
                  <p className="text-sm text-slate-600">Preview of active requests across campus departments.</p>
                </div>
                <span className="text-xs font-medium text-slate-500">{SAMPLE_TICKETS.length} tickets</span>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {SAMPLE_TICKETS.map((ticket) => (
                  <Card key={ticket.id} ticket={ticket} />
                ))}
              </div>
            </section>
          </>
        ) : (
          <section className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold text-slate-900">Report a Campus Issue</h2>
              <p className="mt-1 text-sm text-slate-600">
                Fill in the details below so the right campus team can resolve it quickly.
              </p>

              {submitted && (
                <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
                  Ticket draft validated! (Backend integration coming in Week 3.)
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Issue Title</label>
                  <input
                    required
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Water cooler leaking near Library"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Location</label>
                  <input
                    required
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. CS Block • Lab 3"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option>IT</option>
                      <option>Hostel</option>
                      <option>Classroom</option>
                      <option>Lab</option>
                      <option>Maintenance</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700">Priority</label>
                    <select
                      value={formData.priority}
                      onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Description</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe the issue and when it started..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() =>
                      alert('Gemini AI categorization & priority triage will be connected in a later week!')
                    }
                    className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-medium text-blue-700 transition hover:bg-blue-100"
                  >
                    ✨ Suggest with Gemini AI
                  </button>
                  <button
                    type="submit"
                    className="flex-1 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
                  >
                    Submit Ticket
                  </button>
                </div>
              </form>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
