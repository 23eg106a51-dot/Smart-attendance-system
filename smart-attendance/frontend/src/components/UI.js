// ─── Avatar ───────────────────────────────────────────────────────────────────
export const Avatar = ({ initials, size = 40, color = '#38bdf8' }) => (
  <div style={{
    width: size, height: size, borderRadius: '50%',
    background: `linear-gradient(135deg, ${color}33, ${color}66)`,
    border: `2px solid ${color}55`,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: 'Syne, sans-serif', fontWeight: 700,
    fontSize: size * 0.32, color, flexShrink: 0,
  }}>{initials}</div>
);

// ─── Badge ────────────────────────────────────────────────────────────────────
export const Badge = ({ status }) => {
  const map = {
    Present:  { bg: '#34d39922', color: '#34d399' },
    Absent:   { bg: '#f8717122', color: '#f87171' },
    Late:     { bg: '#fbbf2422', color: '#fbbf24' },
    Approved: { bg: '#34d39922', color: '#34d399' },
    Pending:  { bg: '#fbbf2422', color: '#fbbf24' },
    Rejected: { bg: '#f8717122', color: '#f87171' },
  };
  const s = map[status] || { bg: '#64748b22', color: '#64748b' };
  return (
    <span style={{
      background: s.bg, color: s.color, padding: '3px 10px',
      borderRadius: 20, fontSize: 11, fontWeight: 600,
      border: `1px solid ${s.color}44`,
    }}>{status}</span>
  );
};

// ─── Stat Card ────────────────────────────────────────────────────────────────
export const StatCard = ({ icon, label, value, sub, color = '#38bdf8' }) => (
  <div className="fade-up" style={{
    background: 'linear-gradient(135deg, var(--surface), var(--surface2))',
    border: '1px solid var(--border)', borderRadius: 16, padding: '20px 24px',
    boxShadow: `0 0 30px ${color}10`, position: 'relative', overflow: 'hidden',
    transition: 'transform 0.2s, box-shadow 0.2s', cursor: 'default',
  }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = `0 8px 40px ${color}25`; }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)';    e.currentTarget.style.boxShadow = `0 0 30px ${color}10`; }}
  >
    <div style={{ position: 'absolute', top: 0, right: 0, width: 80, height: 80, background: `radial-gradient(circle at top right, ${color}18, transparent)`, borderRadius: '0 16px 0 100%' }} />
    <div style={{ fontSize: 24, marginBottom: 10 }}>{icon}</div>
    <div style={{ fontSize: 28, fontFamily: 'Syne, sans-serif', fontWeight: 800, color, lineHeight: 1 }}>{value}</div>
    <div style={{ fontWeight: 500, marginTop: 4, fontSize: 13 }}>{label}</div>
    {sub && <div style={{ color: 'var(--muted)', fontSize: 11, marginTop: 4 }}>{sub}</div>}
  </div>
);

// ─── Spinner ──────────────────────────────────────────────────────────────────
export const Spinner = () => (
  <div style={{ display: 'flex', justifyContent: 'center', padding: 40 }}>
    <div style={{ width: 32, height: 32, border: '3px solid var(--border)', borderTopColor: 'var(--accent)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
  </div>
);

// ─── Input ────────────────────────────────────────────────────────────────────
export const Input = ({ label, ...props }) => (
  <div>
    {label && <label style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, letterSpacing: '0.04em', display: 'block', marginBottom: 6 }}>{label.toUpperCase()}</label>}
    <input {...props} style={{
      width: '100%', padding: '11px 14px', borderRadius: 10,
      background: 'var(--surface2)', border: '1px solid var(--border)',
      color: 'var(--text)', fontSize: 14, outline: 'none',
      fontFamily: 'Space Grotesk, sans-serif', transition: 'border-color 0.2s',
      ...(props.style || {}),
    }}
      onFocus={e => e.target.style.borderColor = '#38bdf8'}
      onBlur={e  => e.target.style.borderColor = 'rgba(99,179,237,0.12)'}
    />
  </div>
);

// ─── Button ───────────────────────────────────────────────────────────────────
export const Button = ({ children, variant = 'primary', loading, ...props }) => (
  <button {...props} disabled={loading || props.disabled} style={{
    padding: '11px 22px', borderRadius: 10, border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
    fontWeight: 700, fontSize: 14, fontFamily: 'Syne, sans-serif', transition: 'all 0.2s',
    ...(variant === 'primary' ? {
      background: 'linear-gradient(135deg, #38bdf8, #818cf8)',
      color: '#fff', boxShadow: '0 4px 20px rgba(56,189,248,0.3)',
    } : variant === 'danger' ? {
      background: 'rgba(248,113,113,0.15)', color: '#f87171', border: '1px solid rgba(248,113,113,0.3)',
    } : {
      background: 'var(--surface2)', color: 'var(--muted)', border: '1px solid var(--border)',
    }),
    ...(props.style || {}),
  }}>
    {loading ? <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ width: 14, height: 14, border: '2px solid #64748b', borderTopColor: '#38bdf8', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} />Loading...</span> : children}
  </button>
);
