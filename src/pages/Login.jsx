import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Eye, EyeOff } from 'lucide-react';
import { useUser } from '../context/UserContext';

const Login = () => {
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();
  const { loginUser } = useUser(); // Changed from updateUser to loginUser

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate Login
    loginUser({
      name: "Demo Student",
      email: "student@university.ac.uk",
      course: "Computer Science",
      year: "2nd Year",
      avatar: null 
    });
    navigate('/dashboard');
  };

  return (
    <div className="center-content fade-in">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon-circle"><GraduationCap size={32} color="white" /></div>
          <h2>Login</h2><p>Access your student portal</p>
        </div>

        <form style={{ width: '100%' }} onSubmit={handleLogin}>
          <div className="form-group"><input type="email" placeholder="Email" className="input-field" required /></div>
          <div className="form-group">
            <div className="input-wrapper">
              <input type={showPass ? "text" : "password"} placeholder="Password" className="input-field" required />
              <div className="eye-icon" onClick={() => setShowPass(!showPass)}>{showPass ? <EyeOff size={20} /> : <Eye size={20} />}</div>
            </div>
          </div>
          <button type="submit" className="primary-btn">Login</button>
        </form>

        <button className="link-text" onClick={() => navigate('/signup')}>
          Don't have an account? <strong>Create Profile</strong>
        </button>
      </div>
    </div>
  );
};

export default Login;