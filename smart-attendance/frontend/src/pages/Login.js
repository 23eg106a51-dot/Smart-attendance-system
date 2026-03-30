import { useState } from 'react';
import { useAuth } from '../services/AuthContext';
import { Input, Button } from '../components/UI';

export default function Login() {
  const { login } = useAuth();
  const [form, setForm]     = useState({ email: '', password: '', role: 'student' });
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleLogin = async () => {
    if (!form.email || !form.password) { setError('Please fill in all fields.'); return; }
    setLoading(true); setError('');
    try {
      await login(form.email, form.password, form.role);
    } catch (e) {
      setError(e.response?.data?.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--bg)',
      backgroundImage: `radial-gradient(ellipse at 20% 50%, rgba(56,189,248,0.07) 0%, transparent 60%),
                        radial-gradient(ellipse at 80% 20%, rgba(129,140,248,0.07) 0%, transparent 50%)`,
    }}>
      {/* Grid overlay */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none',
        backgroundImage: `linear-gradient(rgba(99,179,237,0.04) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(99,179,237,0.04) 1px, transparent 1px)`,
        backgroundSize: '50px 50px',
      }} />

      <div className="fade-up" style={{ width: '100%', maxWidth: 440, padding: '0 16px' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{
            width: 64, height: 64, borderRadius: 18,
            background: 'linear-gradient(135deg, #38bdf8, #818cf8)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px', fontSize: 28,
            boxShadow: '0 0 40px rgba(56,189,248,0.35)',
            animation: 'float 3s ease-in-out infinite',
          }}>🎓</div>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 26, fontWeight: 800 }}>Smart Attendance</h1>
          <p style={{ color: 'var(--muted)', fontSize: 13, marginTop: 4 }}>Face Recognition · School Edition</p>
        </div>

        {/* Card */}
        <div style={{
          background: 'var(--surface)', borderRadius: 20,
          border: '1px solid var(--border)', padding: 32,
          boxShadow: '0 0 60px rgba(56,189,248,0.08)',
        }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 18, marginBottom: 24 }}>Sign in to your account</h2>

          {/* Role toggle */}
          <div style={{ display: 'flex', background: 'var(--surface2)', borderRadius: 10, padding: 4, marginBottom: 20, gap: 4 }}>
            {['student', 'admin', 'teacher'].map(r => (
              <button key={r} onClick={() => setForm({ ...form, role: r })} style={{
                flex: 1, padding: '8px 0', borderRadius: 7, border: 'none',
                background: form.role === r ? 'linear-gradient(135deg, #38bdf8, #818cf8)' : 'transparent',
                color: form.role === r ? '#fff' : 'var(--muted)',
                fontWeight: 600, fontSize: 12, cursor: 'pointer', textTransform: 'capitalize',
                transition: 'all 0.2s', fontFamily: 'Space Grotesk, sans-serif',
              }}>{r}</button>
            ))}
          </div>

          <div style={{ marginBottom: 14 }}>
            <Input label="Email Address" type="email" placeholder="you@college.edu"
              value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
              onKeyDown={e => e.key === 'Enter' && handleLogin()} />
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600, letterSpacing: '0.04em', display: 'block', marginBottom: 6 }}>PASSWORD</label>
            <div style={{ position: 'relative' }}>
              <Input type={showPass ? 'text' : 'password'} placeholder="••••••••"
                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                onKeyDown={e => e.key === 'Enter' && handleLogin()} />
              <button onClick={() => setShowPass(!showPass)} style={{
                position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', fontSize: 16,
              }}>{showPass ? '🙈' : '👁️'}</button>
            </div>
          </div>

          {error && (
            <div style={{ color: '#f87171', fontSize: 12, marginBottom: 14, padding: '8px 12px', background: '#f8717115', borderRadius: 8, border: '1px solid #f8717133' }}>{error}</div>
          )}

          <Button loading={loading} onClick={handleLogin} style={{ width: '100%' }}>Sign In →</Button>

          <div style={{ textAlign: 'center', marginTop: 16, color: 'var(--muted)', fontSize: 12 }}>
            Default admin: <strong>admin@school.edu</strong> / <strong>admin123</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
