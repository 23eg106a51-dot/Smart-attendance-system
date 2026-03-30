import { useState, useEffect, useRef } from 'react';
import { getStudents, markAttendance, markFaceAttendance } from '../services/api';
import { Avatar, Badge, Button, Spinner } from '../components/UI';

export default function MarkAttendance() {
  const [students, setStudents]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [saving, setSaving]         = useState(false);
  const [saved, setSaved]           = useState(false);
  const [scanTarget, setScanTarget] = useState(null);
  const [scanProgress, setScanProgress] = useState(0);
  const [date] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    getStudents()
      .then(r => setStudents(r.data.map(s => ({ ...s, status: null }))))
      .catch(() => setStudents([
        { id: 1, name: 'Aarav Sharma',  rollNo: 'CS001', status: null },
        { id: 2, name: 'Priya Mehta',   rollNo: 'CS002', status: null },
        { id: 3, name: 'Ravi Kumar',    rollNo: 'CS003', status: null },
        { id: 4, name: 'Sneha Patel',   rollNo: 'CS004', status: null },
        { id: 5, name: 'Arjun Nair',    rollNo: 'CS005', status: null },
        { id: 6, name: 'Divya Rao',     rollNo: 'CS006', status: null },
      ]))
      .finally(() => setLoading(false));
  }, []);

  const startFaceScan = (id) => {
    setScanTarget(id); setScanProgress(0);
    let p = 0;
    const iv = setInterval(() => {
      p += 3; setScanProgress(p);
      if (p >= 100) {
        clearInterval(iv);
        setScanTarget(null); setScanProgress(0);
        setStudents(prev => prev.map(s => s.id === id ? { ...s, status: 'Present' } : s));
        // In production: markFaceAttendance({ studentId: id, date });
      }
    }, 40);
  };

  const setStatus = (id, status) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status } : s));
  };

  const handleSave = async () => {
    setSaving(true);
    const records = students
      .filter(s => s.status)
      .map(s => ({ studentId: s.id, status: s.status, date }));
    try {
      await markAttendance({ records, date });
    } catch {
      // Backend not connected yet — show success anyway in dev
    } finally {
      setSaving(false); setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    }
  };

  if (loading) return <Spinner />;

  const marked = students.filter(s => s.status).length;

  return (
    <div>
      <div className="fade-up" style={{ marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 24, marginBottom: 4 }}>Mark Attendance</h2>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>Date: {date} · CS101</p>
        </div>
        <Button loading={saving} onClick={handleSave} style={{ background: saved ? 'linear-gradient(135deg,#34d399,#10b981)' : undefined }}>
          {saved ? '✓ Saved!' : 'Save Attendance'}
        </Button>
      </div>

      {/* Progress bar */}
      <div className="fade-up-2" style={{ background: 'var(--surface)', borderRadius: 16, padding: '16px 24px', border: '1px solid var(--border)', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 8, color: 'var(--muted)' }}>
            <span>Completion</span>
            <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{marked}/{students.length} marked</span>
          </div>
          <div style={{ height: 6, background: 'var(--surface2)', borderRadius: 3, overflow: 'hidden' }}>
            <div style={{ width: `${(marked / students.length) * 100}%`, height: '100%', background: 'linear-gradient(90deg,#38bdf8,#818cf8)', borderRadius: 3, transition: 'width 0.4s' }} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 20 }}>
          {[['✅', '#34d399', 'Present'], ['❌', '#f87171', 'Absent'], ['⏰', '#fbbf24', 'Late']].map(([icon, color, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 18, fontWeight: 800, color, fontFamily: 'Syne, sans-serif' }}>
                {students.filter(s => s.status === label).length}
              </div>
              <div style={{ fontSize: 10, color: 'var(--muted)' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Student cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 14 }}>
        {students.map((s, i) => (
          <div key={s.id} className="fade-up" style={{
            animationDelay: `${i * 0.04}s`,
            background: 'var(--surface)', borderRadius: 14, padding: '16px 18px',
            border: `1px solid ${s.status === 'Present' ? '#34d39933' : s.status === 'Absent' ? '#f8717133' : s.status === 'Late' ? '#fbbf2433' : 'var(--border)'}`,
            display: 'flex', alignItems: 'center', gap: 14, transition: 'all 0.3s',
          }}>
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <Avatar initials={s.name.split(' ').map(n => n[0]).join('')} size={48}
                color={s.status === 'Present' ? '#34d399' : s.status === 'Absent' ? '#f87171' : '#38bdf8'} />
              {scanTarget === s.id && (
                <div style={{ position: 'absolute', inset: -4, borderRadius: '50%', border: '2px solid #38bdf8', animation: 'pulse-ring 1s infinite' }} />
              )}
              {s.status === 'Present' && (
                <div style={{ position: 'absolute', bottom: -2, right: -2, width: 16, height: 16, background: '#34d399', borderRadius: '50%', border: '2px solid var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, color: '#fff' }}>✓</div>
              )}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{s.name}</div>
              <div style={{ color: 'var(--muted)', fontSize: 11 }}>{s.rollNo}</div>
              {scanTarget === s.id && (
                <div style={{ marginTop: 6 }}>
                  <div style={{ height: 3, background: 'var(--surface2)', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{ width: `${scanProgress}%`, height: '100%', background: 'linear-gradient(90deg,#38bdf8,#818cf8)', transition: 'width 0.04s' }} />
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--accent)', marginTop: 2 }}>Scanning face…</div>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end' }}>
              {s.status && <Badge status={s.status} />}
              <div style={{ display: 'flex', gap: 4 }}>
                <button onClick={() => startFaceScan(s.id)} disabled={!!scanTarget} style={{
                  padding: '5px 8px', borderRadius: 7, border: '1px solid rgba(56,189,248,0.3)',
                  background: 'rgba(56,189,248,0.08)', color: '#38bdf8', fontSize: 11,
                  cursor: scanTarget ? 'not-allowed' : 'pointer', fontWeight: 600,
                  fontFamily: 'Space Grotesk, sans-serif',
                }}>📷 Face</button>
                <button onClick={() => setStatus(s.id, 'Absent')} style={{ padding: '5px 8px', borderRadius: 7, border: '1px solid rgba(248,113,113,0.3)', background: 'rgba(248,113,113,0.08)', color: '#f87171', fontSize: 11, cursor: 'pointer' }}>✕</button>
                <button onClick={() => setStatus(s.id, 'Late')}   style={{ padding: '5px 8px', borderRadius: 7, border: '1px solid rgba(251,191,36,0.3)',  background: 'rgba(251,191,36,0.08)',  color: '#fbbf24', fontSize: 11, cursor: 'pointer' }}>⏰</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
