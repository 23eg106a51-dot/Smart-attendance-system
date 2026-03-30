import { useState } from 'react';
import { AuthProvider, useAuth } from './services/AuthContext';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import MarkAttendance from './pages/MarkAttendance';
import AttendanceReport from './pages/AttendanceReport';
import LeaveRecords from './pages/LeaveRecords';

const PAGES = {
  dashboard:  Dashboard,
  attendance: MarkAttendance,
  report:     AttendanceReport,
  leave:      LeaveRecords,
};

function AppInner() {
  const { user, loading } = useAuth();
  const [active, setActive] = useState('dashboard');

  if (loading) return (
    <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
      <div style={{ width: 40, height: 40, border: '3px solid rgba(56,189,248,0.2)', borderTopColor: '#38bdf8', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
    </div>
  );

  if (!user) return <Login />;

  const Page = PAGES[active] || Dashboard;

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar active={active} setActive={setActive} />
      <main style={{
        marginLeft: 240, flex: 1, padding: '32px 36px',
        minHeight: '100vh', background: 'var(--bg)',
        backgroundImage: `radial-gradient(ellipse at 10% 0%, rgba(56,189,248,0.04) 0%, transparent 50%)`,
      }}>
        <Page />
      </main>
    </div>
  );
}

export default function App() {
  return <AuthProvider><AppInner /></AuthProvider>;
}
