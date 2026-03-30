import { useState, useEffect } from 'react';
import { getLeaveRequests, updateLeaveStatus, applyLeave } from '../services/api';
import { Avatar, Badge, Button, Input, Spinner } from '../components/UI';

const MOCK = [
  { id: 1, name: 'Aarav Sharma', rollNo: 'CS001', from: '2025-03-10', to: '2025-03-12', reason: 'Medical',      status: 'Pending',  days: 3 },
  { id: 2, name: 'Priya Mehta',  rollNo: 'CS002', from: '2025-03-08', to: '2025-03-08', reason: 'Family Event', status: 'Approved', days: 1 },
  { id: 3, name: 'Ravi Kumar',   rollNo: 'CS003', from: '2025-03-15', to: '2025-03-17', reason: 'Personal',     status: 'Rejected', days: 3 },
  { id: 4, name: 'Sneha Patel',  rollNo: 'CS004', from: '2025-03-20', to: '2025-03-21', reason: 'Travel',       status: 'Pending',  days: 2 },
  { id: 5, name: 'Arjun Nair',   rollNo: 'CS005', from: '2025-03-05', to: '2025-03-05', reason: 'Medical',      status: 'Approved', days: 1 },
];

const blank = { name: '', rollNo: '', from: '', to: '', reason: '' };

export default function LeaveRecords() {
  const [leaves, setLeaves]     = useState([]);
  const [loading, setLoading]   = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]         = useState(blank);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast]       = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    getLeaveRequests()
      .then(r => setLeaves(r.data))
      .catch(() => setLeaves(MOCK))
      .finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    try { await updateLeaveStatus(id, status); } catch {}
    setLeaves(prev => prev.map(l => l.id === id ? { ...l, status } : l));
    showToast(`Leave ${status.toLowerCase()} successfully`);
  };

  const handleSubmit = async () => {
    if (!form.name || !form.from || !form.to || !form.reason) { showToast('Please fill all fields', true); return; }
    setSubmitting(true);
    const days = Math.max(1, Math.ceil((new Date(form.to) - new Date(form.from)) / 86400000) + 1);
    try {
      const r = await applyLeave({ ...form, days });
      setLeaves(prev => [r.data, ...prev]);
    } catch {
      setLeaves(prev => [{ ...form, id: Date.now(), status: 'Pending', days }, ...prev]);
    } finally {
      setSubmitting(false); setForm(blank); setShowForm(false);
      showToast('Leave application submitted!');
    }
  };

  const showToast = (msg, error = false) => {
    setToast({ msg, error });
    setTimeout(() => setToast(''), 3000);
  };

  const visible = leaves.filter(l => statusFilter === 'all' || l.status === statusFilter);

  if (loading) return <Spinner />;

  return (
    <div>
      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', top: 20, right: 20, zIndex: 1000,
          background: toast.error ? '#f8717122' : '#34d39922',
          border: `1px solid ${toast.error ? '#f8717166' : '#34d39966'}`,
          color: toast.error ? '#f87171' : '#34d399',
          padding: '10px 18px', borderRadius: 10, fontSize: 13, fontWeight: 500,
        }}>{toast.msg}</div>
      )}

      <div className="fade-up" style={{ marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 24, marginBottom: 4 }}>Leave Records</h2>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>Manage student leave applications</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} variant={showForm ? 'secondary' : 'primary'}>
          {showForm ? '✕ Cancel' : '+ Apply Leave'}
        </Button>
      </div>

      {/* Apply form */}
      {showForm && (
        <div className="fade-up" style={{ background: 'var(--surface)', borderRadius: 16, border: '1px solid var(--border)', padding: 24, marginBottom: 20 }}>
          <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16, marginBottom: 18 }}>New Leave Application</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <Input label="Student Name" placeholder="Aarav Sharma" value={form.name}    onChange={e => setForm({ ...form, name: e.target.value })} />
            <Input label="Roll No"      placeholder="CS001"         value={form.rollNo}  onChange={e => setForm({ ...form, rollNo: e.target.value })} />
            <Input label="From Date"    type="date"                  value={form.from}    onChange={e => setForm({ ...form, from: e.target.value })} />
            <Input label="To Date"      type="date"                  value={form.to}      onChange={e => setForm({ ...form, to: e.target.value })} />
            <div style={{ gridColumn: '1/-1' }}>
              <label style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, letterSpacing: '0.04em', display: 'block', marginBottom: 6 }}>REASON</label>
              <textarea placeholder="Reason for leave..." value={form.reason} onChange={e => setForm({ ...form, reason: e.target.value })} rows={2}
                style={{ width: '100%', padding: '10px 12px', borderRadius: 8, background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--text)', fontSize: 13, outline: 'none', resize: 'vertical', fontFamily: 'Space Grotesk, sans-serif' }} />
            </div>
          </div>
          <Button loading={submitting} onClick={handleSubmit} style={{ marginTop: 14 }}>Submit Application</Button>
        </div>
      )}

      {/* Status filter */}
      <div className="fade-up-2" style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {[['all', 'All'], ['Pending', 'Pending'], ['Approved', 'Approved'], ['Rejected', 'Rejected']].map(([v, l]) => (
          <button key={v} onClick={() => setStatusFilter(v)} style={{
            padding: '7px 16px', borderRadius: 20, cursor: 'pointer', fontSize: 12, fontWeight: 600,
            background: statusFilter === v ? 'linear-gradient(135deg,#38bdf8,#818cf8)' : 'var(--surface)',
            color: statusFilter === v ? '#fff' : 'var(--muted)',
            border: statusFilter === v ? 'none' : '1px solid var(--border)',
            fontFamily: 'Space Grotesk, sans-serif',
          }}>{l} {statusFilter === v && `(${visible.length})`}</button>
        ))}
      </div>

      {/* Leave list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {visible.map((l, i) => (
          <div key={l.id} className="fade-up" style={{
            animationDelay: `${i * 0.04}s`,
            background: 'var(--surface)', borderRadius: 14, padding: '16px 20px',
            border: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap',
          }}>
            <Avatar initials={l.name.split(' ').map(n => n[0]).join('')} size={44}
              color={l.status === 'Approved' ? '#34d399' : l.status === 'Rejected' ? '#f87171' : '#fbbf24'} />
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{l.name} <span style={{ color: 'var(--muted)', fontWeight: 400, fontSize: 12 }}>· {l.rollNo}</span></div>
              <div style={{ color: 'var(--muted)', fontSize: 12, marginTop: 2 }}>
                📅 {l.from} → {l.to} · <strong style={{ color: 'var(--text)' }}>{l.days} day{l.days > 1 ? 's' : ''}</strong> · {l.reason}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Badge status={l.status} />
              {l.status === 'Pending' && (
                <div style={{ display: 'flex', gap: 6 }}>
                  <button onClick={() => updateStatus(l.id, 'Approved')} style={{ padding: '5px 12px', borderRadius: 7, border: 'none', background: 'rgba(52,211,153,0.15)', color: '#34d399', fontWeight: 600, fontSize: 12, cursor: 'pointer', fontFamily: 'Space Grotesk, sans-serif' }}>✓ Approve</button>
                  <button onClick={() => updateStatus(l.id, 'Rejected')} style={{ padding: '5px 12px', borderRadius: 7, border: 'none', background: 'rgba(248,113,113,0.15)', color: '#f87171', fontWeight: 600, fontSize: 12, cursor: 'pointer', fontFamily: 'Space Grotesk, sans-serif' }}>✕ Reject</button>
                </div>
              )}
            </div>
          </div>
        ))}
        {visible.length === 0 && <div style={{ padding: 40, textAlign: 'center', color: 'var(--muted)', fontSize: 13 }}>No leave records found.</div>}
      </div>
    </div>
  );
}
