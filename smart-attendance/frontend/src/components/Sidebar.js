import { useAuth } from '../services/AuthContext';
import { Avatar } from './UI';

const nav = [
  { id: 'dashboard',  icon: '⊞',  label: 'Dashboard' },
  { id: 'attendance', icon: '📷', label: 'Mark Attendance' },
  { id: 'report',     icon: '📊', label: 'Attendance Report' },
  { id: 'leave',      icon: '📋', label: 'Leave Records' },
];

export default function Sidebar({ active, setActive }) {
  const { user, logout } = useAuth();

  return (
    <div style={{
      width: 240, background: 'var(--surface)', borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column', padding: '24px 0',
      position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 100,
      boxShadow: '4px 0 30px rgba(0,0,0,0.3)',
    }}>
      {/* Brand */}
      <div style={{ padding: '0 20px 24px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #38bdf8, #818cf8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
            boxShadow: '0 0 20px rgba(56,189,248,0.3)', animation: 'float 3s ease-in-out infinite',
          }}>🎓</div>
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 14, lineHeight: 1.2 }}>SmartAttend</div>
            <div style={{ color: 'var(--muted)', fontSize: 10 }}>School Edition</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
        {nav.map(item => (
          <button key={item.id} onClick={() => setActive(item.id)} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '10px 14px', borderRadius: 10, border: 'none',
            background: active === item.id ? 'linear-gradient(135deg, rgba(56,189,248,0.18), rgba(129,140,248,0.12))' : 'transparent',
            borderLeft: active === item.id ? '3px solid #38bdf8' : '3px solid transparent',
            color: active === item.id ? 'var(--accent)' : 'var(--muted)',
            fontWeight: active === item.id ? 600 : 400,
            fontSize: 13, cursor: 'pointer', textAlign: 'left', width: '100%',
            transition: 'all 0.2s', fontFamily: 'Space Grotesk, sans-serif',
          }}
            onMouseEnter={e => { if (active !== item.id) { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = 'var(--text)'; } }}
            onMouseLeave={e => { if (active !== item.id) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--muted)'; } }}
          >
            <span style={{ fontSize: 16 }}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* User footer */}
      <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <Avatar initials={(user?.email || 'U').slice(0, 2).toUpperCase()} size={34} />
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, textTransform: 'capitalize' }}>{user?.role || 'User'}</div>
            <div style={{ fontSize: 10, color: 'var(--muted)', maxWidth: 130, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.email}</div>
          </div>
        </div>
        <button onClick={logout} style={{
          width: '100%', padding: '8px 0', borderRadius: 8, border: '1px solid var(--border)',
          background: 'transparent', color: '#f87171', fontSize: 12, fontWeight: 600,
          cursor: 'pointer', fontFamily: 'Space Grotesk, sans-serif', transition: 'all 0.2s',
        }}
          onMouseEnter={e => e.currentTarget.style.background = '#f8717115'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >Sign Out</button>
      </div>
    </div>
  );
}
