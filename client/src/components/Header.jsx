import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header-bar">
      <div className="dashboard-container">
        <div className="header-inner">
          {/* Logo */}
          <div className="header-logo">
            <div className="header-logo-icon">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="#818cf8" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
              </svg>
            </div>
            <span className="header-title">Analytics Dashboard</span>
          </div>

          {/* User info + Logout */}
          <div className="header-user">
            {/* Avatar */}
            <div className="header-avatar">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            {/* Name + Role */}
            <div className="header-user-info">
              <span className="header-user-name">{user?.name}</span>
              <span className="header-user-role">
                <span className="header-role-dot" style={{ background: user?.role === 'admin' ? '#f59e0b' : '#10b981' }}></span>
                {user?.role}
              </span>
            </div>
            {/* Divider */}
            <div className="header-divider"></div>
            {/* Logout */}
            <button onClick={handleLogout} className="header-logout-btn">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
              </svg>
              <span className="header-logout-text">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
