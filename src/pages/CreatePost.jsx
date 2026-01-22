import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Image as ImageIcon, Calendar, Camera, ChevronDown, X 
} from 'lucide-react';

const CreatePost = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null); // Reference to the hidden file input
  
  // Form State
  const [postType, setPostType] = useState('notice');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [visibility, setVisibility] = useState('aru');
  const [coverImage, setCoverImage] = useState(null); // Stores the uploaded image URL

  // Handle Image Selection
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setCoverImage(imageUrl);
    }
  };

  // Remove Image
  const handleRemoveImage = (e) => {
    e.stopPropagation(); // Prevent opening the file dialog again
    setCoverImage(null);
    if (fileInputRef.current) fileInputRef.current.value = ''; // Reset input
  };

  return (
    <div className="dashboard-container fade-in" style={{ backgroundColor: '#EEF6FF' }}>
      
      {/* --- Header Section --- */}
      <div className="create-post-header">
        <div className="header-top-row">
          <button onClick={() => navigate(-1)} className="icon-btn-white">
            <ArrowLeft size={24} color="white" />
          </button>
          <div className="header-text">
            <h2>Create Post</h2>
            <p className="header-subtitle">Share with your community</p>
          </div>
          <div style={{ width: 24 }}></div>
        </div>
      </div>

      {/* --- Scrollable Form Content --- */}
      <div className="scroll-content" style={{ marginTop: '-20px', paddingBottom: '40px' }}>
        <div className="content-padding">
          
          {/* 1. Post Type Card */}
          <div className="form-card">
            <label className="form-label">Post Type</label>
            <div className="type-selector-row">
              <button 
                className={`type-btn ${postType === 'notice' ? 'active' : ''}`}
                onClick={() => setPostType('notice')}
              >
                <div className={`icon-circle ${postType === 'notice' ? 'active' : ''}`}>
                  <ImageIcon size={24} />
                </div>
                <span>Notice</span>
              </button>
              
              <button 
                className={`type-btn ${postType === 'event' ? 'active' : ''}`}
                onClick={() => setPostType('event')}
              >
                <div className={`icon-circle ${postType === 'event' ? 'active' : ''}`}>
                  <Calendar size={24} />
                </div>
                <span>Event</span>
              </button>
            </div>
          </div>

          {/* 2. Cover Image Card (Updated for Upload) */}
          <div className="form-card">
            <label className="form-label">Cover Image</label>
            
            {/* Hidden File Input */}
            <input 
              type="file" 
              ref={fileInputRef} 
              style={{ display: 'none' }} 
              accept="image/png, image/jpeg, image/jpg" 
              onChange={handleImageUpload} 
            />

            <div 
              className="upload-area" 
              onClick={() => fileInputRef.current.click()}
              style={coverImage ? { padding: 0, border: 'none', position: 'relative', overflow: 'hidden' } : {}}
            >
              {coverImage ? (
                /* Image Preview */
                <>
                  <img 
                    src={coverImage} 
                    alt="Cover Preview" 
                    style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '20px' }} 
                  />
                  <button 
                    onClick={handleRemoveImage}
                    style={{
                      position: 'absolute', top: 10, right: 10, 
                      background: 'rgba(0,0,0,0.5)', borderRadius: '50%', 
                      padding: 6, border: 'none', cursor: 'pointer', color: 'white'
                    }}
                  >
                    <X size={18} />
                  </button>
                </>
              ) : (
                /* Upload Placeholder */
                <div className="upload-placeholder">
                  <div className="camera-icon-box">
                    <Camera size={28} color="white" />
                  </div>
                  <span className="upload-text">Upload Cover Image</span>
                  <span className="upload-subtext">PNG, JPG up to 10MB</span>
                </div>
              )}
            </div>
          </div>

          {/* 3. Title Card */}
          <div className="form-card">
            <label className="form-label">Title</label>
            <input 
              type="text" 
              placeholder="e.g., Important Announcement" 
              className="form-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* 4. Description Card */}
          <div className="form-card">
            <label className="form-label">Description</label>
            <div className="textarea-wrapper">
              <textarea 
                placeholder="Share the details of your post..." 
                className="form-textarea"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <span className="char-count">{description.length} characters</span>
          </div>

          {/* 5. Category Card */}
          <div className="form-card">
            <label className="form-label">Category</label>
            <div className="custom-select-wrapper">
              <select 
                className="form-input select-arrow"
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="" disabled>Choose category</option>
                <option value="academic">Academic</option>
                <option value="events">Events</option>
                <option value="sports">Sports</option>
              </select>
              <ChevronDown className="select-icon" size={20} color="#9CA3AF" />
            </div>
          </div>

          {/* 6. Visibility Card */}
          <div className="form-card">
            <label className="form-label">Visibility</label>
            <div className="visibility-stack">
              <div 
                className={`visibility-option ${visibility === 'aru' ? 'active' : ''}`}
                onClick={() => setVisibility('aru')}
              >
                <div className={`radio-circle ${visibility === 'aru' ? 'active' : ''}`}>
                  {visibility === 'aru' && <div className="radio-dot" />}
                </div>
                <span>All ARU Students</span>
              </div>

              <div 
                className={`visibility-option ${visibility === 'all' ? 'active' : ''}`}
                onClick={() => setVisibility('all')}
              >
                <div className={`radio-circle ${visibility === 'all' ? 'active' : ''}`}>
                  {visibility === 'all' && <div className="radio-dot" />}
                </div>
                <span>All Students</span>
              </div>
            </div>
          </div>

          {/* Publish Button */}
          <button className="publish-btn" onClick={() => navigate('/notices')}>
            Publish Notice
          </button>

        </div>
      </div>
    </div>
  );
};

export default CreatePost;