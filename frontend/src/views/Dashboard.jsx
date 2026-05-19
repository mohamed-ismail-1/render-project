import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, token, logout } = useAuth();
  const [showToken, setShowToken] = useState(false);

  // Fallback username values
  const username = user?.username || 'Guest';
  const email = user?.email || 'N/A';
  const role = user?.role || 'ROLE_USER';
  const userId = user?.id || 'N/A';
  
  // Format creation date
  const formatCreationDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    } catch (e) {
      return dateString;
    }
  };

  // Generate a beautiful SVG avatar from username initials
  const getInitials = (name) => {
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <div className="container py-5 flex-grow-1 d-flex flex-column align-items-center justify-content-center">
      <div className="w-100" style={{ maxWidth: '650px' }}>
        <div className="glass-card text-white">
          <div className="text-center mb-4">
            <div className="profile-avatar-wrapper">
              <svg className="profile-avatar" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="48" fill="var(--bg-surface)" stroke="var(--primary-color)" strokeWidth="4" />
                <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="var(--primary-color)" fontSize="32" fontWeight="bold">
                  {getInitials(username)}
                </text>
              </svg>
            </div>
            <h3 className="fw-bold mb-1">{username}</h3>
            <span className="badge-role">{role}</span>
          </div>

          <hr className="my-4" style={{ borderColor: 'var(--border-color)' }} />

          <div className="row g-3 mb-4">
            <div className="col-12 col-md-6">
              <div className="info-item-card">
                <div className="info-icon-box">
                  <i className="bi bi-hash"></i>
                </div>
                <div>
                  <div className="small opacity-50">User ID</div>
                  <div className="fw-semibold">{userId}</div>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <div className="info-item-card">
                <div className="info-icon-box">
                  <i className="bi bi-envelope"></i>
                </div>
                <div>
                  <div className="small opacity-50">Email Address</div>
                  <div className="fw-semibold text-truncate" style={{ maxWidth: '180px' }}>{email}</div>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <div className="info-item-card">
                <div className="info-icon-box">
                  <i className="bi bi-calendar3"></i>
                </div>
                <div>
                  <div className="small opacity-50">Created Date</div>
                  <div className="fw-semibold small">{formatCreationDate(user?.createdAt)}</div>
                </div>
              </div>
            </div>

            <div className="col-12 col-md-6">
              <div className="info-item-card">
                <div className="info-icon-box">
                  <i className="bi bi-shield-check"></i>
                </div>
                <div>
                  <div className="small opacity-50">Security Level</div>
                  <div className="fw-semibold text-success" style={{ color: 'var(--success-color)' }}>Stateless JWT</div>
                </div>
              </div>
            </div>
          </div>

          {/* Collapsible JWT Section */}
          <div className="mb-4">
            <button
              onClick={() => setShowToken(!showToken)}
              className="btn btn-outline-light btn-sm w-100 py-2 d-flex align-items-center justify-content-between border-1"
              style={{
                borderColor: 'var(--border-color)',
                background: 'rgba(255, 255, 255, 0.02)',
                borderRadius: '10px'
              }}
            >
              <span className="d-flex align-items-center gap-2">
                <i className="bi bi-key-fill text-warning"></i>
                <span>View Session JWT Authentication Token</span>
              </span>
              <i className={`bi ${showToken ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
            </button>

            {showToken && (
              <div className="mt-3 p-3 rounded-3" style={{ background: 'rgba(0, 0, 0, 0.2)', border: '1px solid var(--border-color)' }}>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="small text-warning">JSON Web Token (JWT)</span>
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(token);
                      alert("JWT copied to clipboard!");
                    }}
                    className="btn btn-link text-white p-0 text-decoration-none btn-sm"
                  >
                    <i className="bi bi-clipboard me-1"></i> Copy
                  </button>
                </div>
                <div className="text-break small font-monospace opacity-75" style={{ wordBreak: 'break-all' }}>
                  {token}
                </div>
              </div>
            )}
          </div>

          {/* Log Out CTA */}
          <div className="text-center">
            <button
              onClick={logout}
              className="btn btn-danger w-100 py-3 d-flex align-items-center justify-content-center gap-2"
              style={{ borderRadius: '12px', fontWeight: 600 }}
            >
              <i className="bi bi-box-arrow-right fs-5"></i>
              <span>Logout Securely</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
