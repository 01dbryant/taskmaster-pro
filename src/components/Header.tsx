import React from 'react';
import { useAuth0Context } from '../contexts';
import '../styles/Header.css';

const Header: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth0Context();

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-logo">
          <h1>TaskMaster Pro</h1>
        </div>

        <nav className="header-nav">
          {isAuthenticated && (
            <>
              <div className="user-info">
                <img src={user?.picture} alt={user?.name} className="user-avatar" />
                <span className="user-name">{user?.name}</span>
              </div>
              <button onClick={() => logout()} className="btn-logout">
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
