import React from 'react';
import { useAuth0Context } from '../contexts';
import '../styles/Login.css';

const Login: React.FC = () => {
  const { loginWithRedirect, isLoading } = useAuth0Context();

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <h1>TaskMaster Pro</h1>
          <p>Manage your tasks efficiently with our TypeScript-powered application</p>

          <div className="login-features">
            <div className="feature">
              <h3>✓ Secure Authentication</h3>
              <p>Protected with Auth0 authentication</p>
            </div>
            <div className="feature">
              <h3>✓ Type-Safe Development</h3>
              <p>Built with TypeScript for robust applications</p>
            </div>
            <div className="feature">
              <h3>✓ Task Management</h3>
              <p>Create, edit, and organize your tasks</p>
            </div>
          </div>

          <button
            onClick={() => loginWithRedirect()}
            disabled={isLoading}
            className="btn-login"
          >
            {isLoading ? 'Loading...' : 'Login with Auth0'}
          </button>

          <p className="login-footer">
            Sign in with your Auth0 account to get started
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
