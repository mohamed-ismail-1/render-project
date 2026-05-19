import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { username, email, password, confirmPassword } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const getPasswordStrength = () => {
    if (!password) return { text: '', color: 'bg-transparent', score: 0 };
    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 10) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    switch (score) {
      case 1:
      case 2:
        return { text: 'Weak', color: 'bg-danger', width: '33%', score };
      case 3:
      case 4:
        return { text: 'Medium', color: 'bg-warning', width: '66%', score };
      case 5:
        return { text: 'Strong', color: 'bg-success', width: '100%', score };
      default:
        return { text: '', color: 'bg-transparent', width: '0%', score };
    }
  };

  const strength = getPasswordStrength();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic Validation
    if (!username || !email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (username.length < 3) {
      setError('Username must be at least 3 characters');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/api/auth/register', {
        username,
        email,
        password
      });

      const { token, id, username: resUser, email: resEmail, role } = response.data;
      login({ id, username: resUser, email: resEmail, role }, token);
      navigate('/');
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError('Something went wrong during registration. Please try again.');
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
              <i className="bi bi-person-plus-fill fs-2" style={{ color: 'var(--primary-color)' }}></i>
            </div>
            <h2 className="fw-bold mb-1">Create Account</h2>
            <p className="opacity-75 fs-6">Sign up to get access to custom authentication portal</p>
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

            {/* Email Input */}
            <div className="custom-input-group">
              <i className="bi bi-envelope custom-input-icon"></i>
              <input
                type="email"
                className="custom-input"
                placeholder="Email Address"
                name="email"
                value={email}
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

            {/* Password Strength Indicator */}
            {password && (
              <div className="mb-3 text-start">
                <div className="d-flex justify-content-between mb-1">
                  <span className="small opacity-75">Password Strength:</span>
                  <span className="small fw-semibold" style={{ color: strength.score >= 3 ? 'var(--success-color)' : 'var(--error-color)' }}>
                    {strength.text}
                  </span>
                </div>
                <div className="progress" style={{ height: '6px', backgroundColor: 'rgba(255, 255, 255, 0.1)' }}>
                  <div
                    className={`progress-bar ${strength.color}`}
                    role="progressbar"
                    style={{ width: strength.width, transition: 'width 0.4s ease' }}
                    aria-valuenow={strength.score}
                    aria-valuemin="0"
                    aria-valuemax="5"
                  ></div>
                </div>
              </div>
            )}

            {/* Confirm Password Input */}
            <div className="custom-input-group">
              <i className="bi bi-lock-fill custom-input-icon"></i>
              <input
                type={showPassword ? 'text' : 'password'}
                className="custom-input"
                placeholder="Confirm Password"
                name="confirmPassword"
                value={confirmPassword}
                onChange={handleChange}
                required
              />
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
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Sign Up</span>
                  <i className="bi bi-arrow-right-short fs-5"></i>
                </>
              )}
            </button>
          </form>

          <p className="mb-0 small opacity-75">
            Already have an account?{' '}
            <Link to="/login" className="fw-semibold text-decoration-none" style={{ color: 'var(--primary-color)' }}>
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
