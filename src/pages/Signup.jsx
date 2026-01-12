import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, User, X, Upload } from 'lucide-react';
import { useUser } from '../context/UserContext';

const Signup = () => {
  const navigate = useNavigate();
  const { loginUser } = useUser(); 
  
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    course: 'Computer Science', 
    year: '1st Year',
    skills: '' 
  });
  
  const [profilePic, setProfilePic] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [cameraMode, setCameraMode] = useState(false);
  const videoRef = useRef(null);
  const fileInputRef = useRef(null);

  const avatars = [
    "https://api.dicebear.com/9.x/avataaars/svg?seed=Felix", "https://api.dicebear.com/9.x/avataaars/svg?seed=Aneka",
    "https://api.dicebear.com/9.x/avataaars/svg?seed=Liam", "https://api.dicebear.com/9.x/avataaars/svg?seed=Zoe",
    "https://api.dicebear.com/9.x/avataaars/svg?seed=Alexander", "https://api.dicebear.com/9.x/avataaars/svg?seed=Sara",
    "https://api.dicebear.com/9.x/avataaars/svg?seed=Justin", "https://api.dicebear.com/9.x/avataaars/svg?seed=Audrey",
    "https://api.dicebear.com/9.x/avataaars/svg?seed=Robert", "https://api.dicebear.com/9.x/avataaars/svg?seed=Taylor",
    "https://api.dicebear.com/9.x/avataaars/svg?seed=Chase", "https://api.dicebear.com/9.x/avataaars/svg?seed=Jessica"
  ];

  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    // 1. Process Skills (Split comma-separated string into array)
    const skillsArray = formData.skills
      ? formData.skills.split(',').map(s => s.trim()).filter(s => s !== "")
      : ["React", "Design"]; // Fallback if empty

    // 2. Update Context
    loginUser({
      name: formData.name || "New Student",
      email: formData.email || "student@ecosystem.ac.uk",
      course: formData.course,
      year: formData.year,
      skills: skillsArray,
      avatar: profilePic
    });

    // 3. Redirect
    navigate('/dashboard');
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => { setProfilePic(reader.result); setShowModal(false); };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    setCameraMode(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch (err) { alert("Camera access denied."); setCameraMode(false); }
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    if (video) {
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth; canvas.height = video.videoHeight;
      canvas.getContext('2d').drawImage(video, 0, 0);
      setProfilePic(canvas.toDataURL('image/png'));
      video.srcObject.getTracks().forEach(track => track.stop());
      setCameraMode(false); setShowModal(false);
    }
  };

  return (
    <div className="center-content fade-in" style={{ justifyContent: 'flex-start', paddingTop: '60px' }}>
      <div className="auth-card">
        <div className="auth-header"><h2>Create Profile</h2></div>
        
        <div className="profile-upload" onClick={() => setShowModal(true)}>
          {profilePic ? <img src={profilePic} alt="Profile" className="profile-img-preview" /> : <User size={32} color="#9CA3AF" />}
          <div className="camera-badge"><Camera size={14} /></div>
        </div>

        {showModal && (
          <div className="modal-overlay fade-in">
            <div className="modal-content">
              <div className="modal-header"><h3>Choose Picture</h3><button className="icon-btn" onClick={() => setShowModal(false)}><X size={20}/></button></div>
              {!cameraMode ? (
                <>
                  <p className="modal-label">Pick an avatar</p>
                  <div className="avatar-grid">
                    {avatars.map((av, i) => <div key={i} className="avatar-item" onClick={() => { setProfilePic(av); setShowModal(false); }}><img src={av} alt="av" /></div>)}
                  </div>
                  <div className="divider"><span>OR</span></div>
                  <div className="action-buttons">
                    <button className="secondary-btn" onClick={() => fileInputRef.current.click()}><Upload size={18}/> Upload</button>
                    <button className="secondary-btn" onClick={startCamera}><Camera size={18}/> Camera</button>
                  </div>
                  <input type="file" ref={fileInputRef} style={{display:'none'}} onChange={handleFile} accept="image/*"/>
                </>
              ) : (
                <div className="camera-view">
                  <video ref={videoRef} autoPlay playsInline muted className="live-video"></video>
                  <button className="capture-btn" onClick={capturePhoto}><div className="capture-inner"></div></button>
                </div>
              )}
            </div>
          </div>
        )}

        <form style={{ width: '100%' }}>
          <div className="form-group"><input name="name" onChange={handleInputChange} placeholder="Full name" className="input-field" /></div>
          <div className="form-group"><input name="email" onChange={handleInputChange} placeholder="Email" className="input-field" /></div>
          <div className="form-group"><input type="password" placeholder="Password" className="input-field" /></div>
          
          <div className="form-group">
            <select name="course" onChange={handleInputChange} className="input-field" defaultValue="Computer Science">
              <option value="Computer Science">Computer Science</option>
              <option value="Engineering">Engineering</option>
              <option value="Arts & Design">Arts & Design</option>
              <option value="Business">Business</option>
            </select>
          </div>

          <div className="form-group">
            <select name="year" onChange={handleInputChange} className="input-field" defaultValue="1st Year">
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
            </select>
          </div>

          <div className="form-group">
            <input name="skills" onChange={handleInputChange} placeholder="Skills (comma separated)" className="input-field" />
          </div>
          
          <button type="button" className="primary-btn" onClick={handleSubmit}>Continue</button>
        </form>
        <button className="link-text" onClick={() => navigate('/login')}>Already have an account? <strong>Login</strong></button>
      </div>
    </div>
  );
};

export default Signup;