import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { username, password } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); // clear error when typing
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/api/auth/login', { username, password });
      const { token, id, username: resUser, email, role } = response.data;
      
      login({ id, username: resUser, email, role }, token);
      navigate('/');
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError('Something went wrong. Please check your credentials or server connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center flex-grow-1 py-5">
      <div className="w-100" style={{ maxWidth: '450px' }}>
        <div className="glass-card text-center text-white">
          <div className="mb-4">
            <div className="d-inline-flex align-items-center justify-content-center bg-primary bg-opacity-10 text-primary rounded-circle mb-3" style={{ width: '60px', height: '60px', backgroundColor: 'rgba(99, 102, 241, 0.15)' }}>
              <i className="bi bi-shield-lock-fill fs-2" style={{ color: 'var(--primary-color)' }}></i>
            </div>
            <h2 className="fw-bold mb-1">Welcome Back</h2>
            <p className="opacity-75 fs-6">Enter your details to access your dashboard</p>
          </div>

          {error && (
            <div className="alert alert-danger border-0 bg-danger bg-opacity-10 text-danger rounded-3 py-2 text-start d-flex align-items-center gap-2 mb-4" role="alert">
              <i className="bi bi-exclamation-triangle-fill fs-5"></i>
              <span className="small">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            {/* Username Input */}
            <div className="custom-input-group">
              <i className="bi bi-person custom-input-icon"></i>
              <input
                type="text"
                className="custom-input"
                placeholder="Username"
                name="username"
                value={username}
                onChange={handleChange}
                required
              />
            </div>

            {/* Password Input */}
            <div className="custom-input-group">
              <i className="bi bi-lock custom-input-icon"></i>
              <input
                type={showPassword ? 'text' : 'password'}
                className="custom-input"
                placeholder="Password"
                name="password"
                value={password}
                onChange={handleChange}
                required
              />
              <i
                className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'} password-toggle-icon`}
                onClick={() => setShowPassword(!showPassword)}
              ></i>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div className="form-check text-start p-0 d-flex align-items-center gap-2">
                <input
                  type="checkbox"
                  id="rememberMe"
                  className="form-check-input m-0 cursor-pointer"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    borderColor: 'var(--border-color)',
                  }}
                />
                <label className="form-check-label small cursor-pointer opacity-75" htmlFor="rememberMe">
                  Remember me
                </label>
              </div>
              <a href="#" className="small text-decoration-none" style={{ color: 'var(--primary-color)' }} onClick={(e) => { e.preventDefault(); alert("Feature coming soon!"); }}>
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="custom-btn w-100 d-flex align-items-center justify-content-center gap-2 mb-4"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <i className="bi bi-arrow-right-short fs-5"></i>
                </>
              )}
            </button>
          </form>

          <p className="mb-0 small opacity-75">
            Don't have an account?{' '}
            <Link to="/register" className="fw-semibold text-decoration-none" style={{ color: 'var(--primary-color)' }}>
              Create Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
