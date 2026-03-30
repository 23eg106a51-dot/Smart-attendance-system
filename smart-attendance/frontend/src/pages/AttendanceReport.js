import { useState, useEffect } from 'react';
import { getAttendanceReport } from '../services/api';
import { Avatar, Spinner, Button } from '../components/UI';

export default function AttendanceReport() {
  const [data, setData]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [month, setMonth]   = useState(new Date().toISOString().slice(0, 7));

  useEffect(() => {
    getAttendanceReport({ month })
      .then(r => setData(r.data))
      .catch(() => setData([
        { id: 1, name: 'Aarav Sharma', rollNo: 'CS001', present: 42, absent: 5,  late: 3, total: 50, leave: 2 },
        { id: 2, name: 'Priya Mehta',  rollNo: 'CS002', present: 48, absent: 1,  late: 1, total: 50, leave: 1 },
        { id: 3, name: 'Ravi Kumar',   rollNo: 'CS003', present: 30, absent: 15, late: 5, total: 50, leave: 3 },
        { id: 4, name: 'Sneha Patel',  rollNo: 'CS004', present: 45, absent: 3,  late: 2, total: 50, leave: 2 },
        { id: 5, name: 'Arjun Nair',   rollNo: 'CS005', present: 38, absent: 8,  late: 4, total: 50, leave: 1 },
        { id: 6, name: 'Divya Rao',    rollNo: 'CS006', present: 50, absent: 0,  late: 0, total: 50, leave: 0 },
      ]))
      .finally(() => setLoading(false));
  }, [month]);

  const rows = data
    .map(s => ({ ...s, pct: Math.round((s.present / (s.total || 1)) * 100) }))
    .filter(s => filter === 'all' || (filter === 'low' && s.pct < 75) || (filter === 'good' && s.pct >= 75))
    .filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.rollNo.toLowerCase().includes(search.toLowerCase()));

  const exportCSV = () => {
    const header = 'Name,Roll No,Present,Absent,Late,Leave,Attendance%\n';
    const body   = rows.map(r => `${r.name},${r.rollNo},${r.present},${r.absent},${r.late},${r.leave},${r.pct}%`).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([header + body], { type: 'text/csv' }));
    a.download = `attendance_report_${month}.csv`;
    a.click();
  };

  if (loading) return <Spinner />;

  return (
    <div>
      <div className="fade-up" style={{ marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 24, marginBottom: 4 }}>Attendance Report</h2>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>CS Department · {month}</p>
        </div>
        <Button variant="secondary" onClick={exportCSV}>⬇ Export CSV</Button>
      </div>

      {/* Filters */}
      <div className="fade-up-2" style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <input placeholder="Search student or roll no..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{ padding: '9px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontSize: 13, outline: 'none', fontFamily: 'Space Grotesk, sans-serif', flex: 1, minWidth: 200 }} />
        <input type="month" value={month} onChange={e => setMonth(e.target.value)}
          style={{ padding: '9px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontSize: 13, outline: 'none', fontFamily: 'Space Grotesk, sans-serif' }} />
        {[['all', 'All'], ['good', '≥75%'], ['low', 'Below 75%']].map(([v, l]) => (
          <button key={v} onClick={() => setFilter(v)} style={{
            padding: '9px 16px', borderRadius: 10, cursor: 'pointer',
            background: filter === v ? 'linear-gradient(135deg,#38bdf8,#818cf8)' : 'var(--surface)',
            color: filter === v ? '#fff' : 'var(--muted)', fontWeight: 600, fontSize: 12,
            border: filter === v ? 'none' : '1px solid var(--border)',
            fontFamily: 'Space Grotesk, sans-serif',
          }}>{l}</button>
        ))}
      </div>

      {/* Summary row */}
      <div className="fade-up-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Avg Attendance', value: `${rows.length ? Math.round(rows.reduce((a, r) => a + r.pct, 0) / rows.length) : 0}%`, color: '#38bdf8' },
          { label: 'Below 75%',      value: rows.filter(r => r.pct < 75).length,  color: '#f87171' },
          { label: 'Above 90%',      value: rows.filter(r => r.pct >= 90).length, color: '#34d399' },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: 'var(--surface)', borderRadius: 12, padding: '14px 18px', border: '1px solid var(--border)', textAlign: 'center' }}>
            <div style={{ fontSize: 22, fontFamily: 'Syne, sans-serif', fontWeight: 800, color }}>{value}</div>
            <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="fade-up-4" style={{ background: 'var(--surface)', borderRadius: 16, border: '1px solid var(--border)', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 620 }}>
            <thead>
              <tr style={{ background: 'var(--surface2)', borderBottom: '1px solid var(--border)' }}>
                {['Student', 'Roll No', 'Present', 'Absent', 'Late', 'Leave', 'Attendance %'].map(h => (
                  <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: 'var(--muted)', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>{h.toUpperCase()}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((s) => (
                <tr key={s.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Avatar initials={s.name.split(' ').map(n => n[0]).join('')} size={32} color={s.pct >= 75 ? '#34d399' : '#f87171'} />
                      <span style={{ fontWeight: 500, fontSize: 13 }}>{s.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px', color: 'var(--muted)', fontSize: 13 }}>{s.rollNo}</td>
                  <td style={{ padding: '14px 16px', color: '#34d399', fontWeight: 600, fontSize: 13 }}>{s.present}</td>
                  <td style={{ padding: '14px 16px', color: '#f87171', fontWeight: 600, fontSize: 13 }}>{s.absent}</td>
                  <td style={{ padding: '14px 16px', color: '#fbbf24', fontWeight: 600, fontSize: 13 }}>{s.late}</td>
                  <td style={{ padding: '14px 16px', color: 'var(--muted)', fontSize: 13 }}>{s.leave}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ flex: 1, height: 6, background: 'var(--surface2)', borderRadius: 3, overflow: 'hidden', minWidth: 60 }}>
                        <div style={{ width: `${s.pct}%`, height: '100%', borderRadius: 3, background: s.pct >= 75 ? 'linear-gradient(90deg,#34d399,#10b981)' : 'linear-gradient(90deg,#f87171,#ef4444)' }} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 700, minWidth: 36, color: s.pct >= 75 ? '#34d399' : '#f87171' }}>{s.pct}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && <div style={{ padding: 40, textAlign: 'center', color: 'var(--muted)', fontSize: 13 }}>No students match your filter.</div>}
        </div>
      </div>
    </div>
  );
}
