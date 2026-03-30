import { useState, useEffect } from 'react';
import { getDashboardStats, getWeeklyReport } from '../services/api';
import { StatCard, Spinner, Avatar } from '../components/UI';

export default function Dashboard() {
  const [stats, setStats]   = useState(null);
  const [weekly, setWeekly] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getDashboardStats(), getWeeklyReport()])
      .then(([s, w]) => { setStats(s.data); setWeekly(w.data); })
      .catch(() => {
        // Fallback mock data for development
        setStats({ total: 648, present: 512, absent: 98, onLeave: 38 });
        setWeekly([
          { day: 'Mon', present: 52, absent: 8 },
          { day: 'Tue', present: 55, absent: 6 },
          { day: 'Wed', present: 48, absent: 12 },
          { day: 'Thu', present: 58, absent: 5 },
          { day: 'Fri', present: 50, absent: 9 },
          { day: 'Sat', present: 54, absent: 7 },
          { day: 'Sun', present: 56, absent: 6 },
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;

  const cards = [
    { icon: '👥', label: 'Total Students', value: stats?.total ?? 0,    color: '#38bdf8', sub: 'All departments' },
    { icon: '✅', label: 'Present Today',  value: stats?.present ?? 0,  color: '#34d399', sub: `${stats ? Math.round((stats.present/stats.total)*100) : 0}% rate` },
    { icon: '❌', label: 'Absent Today',   value: stats?.absent ?? 0,   color: '#f87171', sub: 'Unexcused' },
    { icon: '📋', label: 'On Leave',       value: stats?.onLeave ?? 0,  color: '#fbbf24', sub: 'Approved leave' },
  ];

  const maxBar = Math.max(...weekly.map(d => d.present + d.absent), 1);

  return (
    <div>
      <div className="fade-up" style={{ marginBottom: 28 }}>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 24, marginBottom: 4 }}>Dashboard</h2>
        <p style={{ color: 'var(--muted)', fontSize: 13 }}>
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} · Computer Science
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 28 }}>
        {cards.map((c, i) => <StatCard key={i} {...c} />)}
      </div>

      {/* Chart + Activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20 }}>
        {/* Bar chart */}
        <div className="fade-up-3" style={{ background: 'var(--surface)', borderRadius: 16, padding: 24, border: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15, marginBottom: 20 }}>Weekly Attendance Overview</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, height: 160 }}>
            {weekly.map((d, i) => {
              const total = d.present + d.absent;
              const pct = total ? (d.present / total) * 100 : 0;
              return (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <div style={{ fontSize: 10, color: 'var(--muted)' }}>{d.present}</div>
                  <div style={{ width: '100%', height: 120, display: 'flex', alignItems: 'flex-end' }}>
                    <div style={{
                      width: '100%', height: `${pct}%`, minHeight: 6,
                      borderRadius: '6px 6px 0 0',
                      background: 'linear-gradient(180deg, #38bdf8, #818cf8)',
                      boxShadow: '0 0 10px rgba(56,189,248,0.3)',
                      transition: 'height 0.6s ease',
                    }} />
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--muted)' }}>{d.day}</div>
                </div>
              );
            })}
          </div>
          <div style={{ display: 'flex', gap: 16, marginTop: 16 }}>
            {[['#38bdf8', 'Present'], ['#f87171', 'Absent']].map(([c, l]) => (
              <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--muted)' }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: c }} />{l}
              </div>
            ))}
          </div>
        </div>

        {/* Quick stats */}
        <div className="fade-up-4" style={{ background: 'var(--surface)', borderRadius: 16, padding: 24, border: '1px solid var(--border)' }}>
          <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Quick Insights</div>
          {[
            { label: 'Attendance Rate', value: `${stats ? Math.round((stats.present / stats.total) * 100) : 0}%`, color: '#34d399' },
            { label: 'Absent Rate',     value: `${stats ? Math.round((stats.absent  / stats.total) * 100) : 0}%`, color: '#f87171' },
            { label: 'Leave Rate',      value: `${stats ? Math.round((stats.onLeave / stats.total) * 100) : 0}%`, color: '#fbbf24' },
          ].map(({ label, value, color }) => (
            <div key={label} style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6, color: 'var(--muted)' }}>
                <span>{label}</span><span style={{ color, fontWeight: 700 }}>{value}</span>
              </div>
              <div style={{ height: 6, background: 'var(--surface2)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ width: value, height: '100%', background: color, borderRadius: 3, transition: 'width 0.8s ease' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
