import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const statuses = ['Applied', 'Interview', 'Offer', 'Rejected'];
const blank = { company: '', role: '', status: 'Applied' };

async function request(path = '', options = {}) {
  const response = await fetch(`/api/jobs${path}`, {
    ...options, headers: { 'Content-Type': 'application/json' }
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Could not reach the API.');
  }
  return response.status === 204 ? null : response.json();
}

function App() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    request().then(setJobs).catch(err => setError(err.message)).finally(() => setLoading(false));
  }, []);

  function reset() { setForm(blank); setEditing(null); }
  function change(event) { setForm({ ...form, [event.target.name]: event.target.value }); }
  async function submit(event) {
    event.preventDefault(); setError(''); setBusy(true);
    try {
      const saved = await request(editing ? `/${editing}` : '', {
        method: editing ? 'PUT' : 'POST', body: JSON.stringify(form)
      });
      setJobs(old => editing ? old.map(job => job._id === editing ? saved : job) : [saved, ...old]);
      reset();
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  async function remove(id) {
    if (!window.confirm('Delete this application?')) return;
    setBusy(true); setError('');
    try {
      await request(`/${id}`, { method: 'DELETE' });
      setJobs(old => old.filter(job => job._id !== id));
      if (editing === id) reset();
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  return <main>
    <header><p className="eyebrow">MY APPLICATIONS</p><h1>Job Tracker</h1><p>Keep your job search organized, one application at a time.</p></header>
    <section className="panel"><h2>{editing ? 'Edit application' : 'Add an application'}</h2>
      <form onSubmit={submit}>
        <label>Company<input name="company" value={form.company} onChange={change} placeholder="e.g. Example Tech" required maxLength={100} /></label>
        <label>Job role<input name="role" value={form.role} onChange={change} placeholder="e.g. React Developer" required maxLength={100} /></label>
        <label>Status<select name="status" value={form.status} onChange={change}>{statuses.map(s => <option key={s}>{s}</option>)}</select></label>
        <div className="actions"><button disabled={busy || loading}>{editing ? 'Save changes' : 'Add job'}</button>{editing && <button type="button" className="secondary" onClick={reset} disabled={busy}>Cancel</button>}</div>
      </form>
    </section>
    {error && <p className="error" role="alert">{error}</p>}
    <section><div className="section-head"><h2>Applications</h2><span>{jobs.length} total</span></div>
      {loading ? <p>Loading applications…</p> : jobs.length === 0 ? <p className="empty">No applications yet. Add your first job above.</p> : <ul className="jobs">{jobs.map(job => <li key={job._id}>
        <div><h3>{job.role}</h3><p>{job.company}</p></div><span className="status">{job.status}</span>
        <div className="actions"><button className="secondary" disabled={busy} onClick={() => { setEditing(job._id); setForm({ company: job.company, role: job.role, status: job.status }); }}>Edit</button><button className="danger" disabled={busy} onClick={() => remove(job._id)}>Delete</button></div>
      </li>)}</ul>}
    </section>
  </main>;
}

createRoot(document.getElementById('root')).render(<App />);
