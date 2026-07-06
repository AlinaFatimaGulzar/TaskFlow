import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
  const { logout } = useContext(AuthContext);

  return (
    <div style={{ width: '250px', height: '100vh', backgroundColor: '#1e1e24', color: '#fff', padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        <h2 style={{ color: '#00d2ff', marginBottom: '30px' }}>Taskflow</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ padding: '12px 0', cursor: 'pointer', borderBottom: '1px solid #333' }}>📋 My Tasks</li>
          <li style={{ padding: '12px 0', cursor: 'pointer', borderBottom: '1px solid #333' }}>📊 Analytics</li>
          <li style={{ padding: '12px 0', cursor: 'pointer', borderBottom: '1px solid #333' }}>⚙️ Settings</li>
        </ul>
      </div>
      <button onClick={logout} style={{ padding: '10px', backgroundColor: '#ff4d4d', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
        Logout 🚪
      </button>
    </div>
  );
};

export default Sidebar;