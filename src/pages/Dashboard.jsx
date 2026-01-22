import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Briefcase, Plus, Folder, Bell, Heart, MessageCircle, Calendar, Users, User } from 'lucide-react';
import { useUser } from '../context/UserContext';

const Dashboard = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('feed');

  const userImage = user.avatar || "https://api.dicebear.com/9.x/avataaars/svg?seed=Fallback";

  // Navigation Handlers with Debugging
  const goToProjects = () => {
    console.log("Navigating to Projects...");
    navigate('/projects');
  };

  const goToJobs = () => {
    console.log("Navigating to Jobs...");
    navigate('/jobs');
  };

  const posts = [
    { id: 1, author: "Sarah Johnson", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Sarah", role: "CS Course", time: "2h ago", content: "Just finished my first ML project! Happy to share my experience.", image: "https://img.freepik.com/free-vector/artificial-intelligence-concept-illustration_114360-1435.jpg", likes: 24, comments: 7 },
    { id: 2, author: "David Chen", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=David", role: "Eng Course", time: "5h ago", content: "Looking for study partners for Data Structures final exam.", image: "https://img.freepik.com/free-vector/online-tutorials-concept_52683-37480.jpg", likes: 15, comments: 12 }
  ];

  const events = [
    { id: 1, title: "Study Group Meetup", group: "CS Students", time: "Tomorrow, 6:00 PM", attendees: 12, icon: <Users size={24} /> },
    { id: 2, title: "Tech Talk: Web3", group: "Tech Enthusiasts", time: "Friday, 4:00 PM", attendees: 26, icon: <User size={24} /> }
  ];

  return (
    <div className="dashboard-container fade-in">
      <div className="scroll-content">
        <div className="dashboard-header">
          <div className="header-content-wrapper">
            <div className="header-top">
              <div>
                <h2 style={{color: 'white', marginBottom: '4px'}}>Welcome back,</h2>
                <p style={{color: 'rgba(255,255,255,0.9)', fontSize: '1.1rem'}}>{user.name}</p>
              </div>
              <img 
                src={userImage} 
                alt="Profile" 
                className="header-avatar" 
                onClick={() => navigate('/profile')}
                style={{ cursor: 'pointer' }}
              />
            </div>
            <div className="course-pill">{user.course} - {user.year}</div>
          </div>
        </div>

        <div className="tab-wrapper">
          <div className="tab-container">
            <button className={`tab-btn ${activeTab === 'feed' ? 'active' : ''}`} onClick={() => setActiveTab('feed')}>Feed</button>
            <button className={`tab-btn ${activeTab === 'events' ? 'active' : ''}`} onClick={() => setActiveTab('events')}>Events</button>
          </div>
        </div>

        <div className="content-padding">
          <div className="content-grid">
            {activeTab === 'feed' ? (
              posts.map(post => (
                <div key={post.id} className="feed-card">
                  <img src={post.image} alt="Post" className="card-image" />
                  <div className="card-body">
                    <div className="author-row">
                      <img src={post.avatar} alt="Author" className="author-img" />
                      <div className="author-info"><h4>{post.author}</h4><div className="meta-info"><span className="tag-badge">{post.role}</span><span className="time-text">{post.time}</span></div></div>
                    </div>
                    <p className="post-text">{post.content}</p>
                    <div className="card-actions"><div className="action-item"><Heart size={18} /> {post.likes}</div><div className="action-item"><MessageCircle size={18} /> {post.comments}</div></div>
                  </div>
                </div>
              ))
            ) : (
              events.map(event => (
                <div key={event.id} className="event-card">
                  <div className="event-header"><div className="event-icon-box">{event.icon}</div><div className="event-info"><h3>{event.title}</h3><span className="community-label">{event.group}</span></div></div>
                  <div className="event-details-row"><div className="detail-item"><Calendar size={16} /> {event.time}</div><div className="detail-item"><Users size={16} /> {event.attendees} going</div></div>
                  <button className="join-btn">Join</button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="bottom-nav">
        <div className="nav-item active">
          <Home size={24} strokeWidth={2.5} />
          <span>Home</span>
        </div>
        
        {/* Jobs Link */}
        <div className="nav-item" onClick={goToJobs} style={{ cursor: 'pointer' }}>
          <Briefcase size={24} />
          <span>Jobs</span>
        </div>
        
        {/* Floating Plus Button - Updated to Navigate to Create Post */}
        <div className="fab-container">
          <div className="fab-btn" onClick={() => navigate('/create-post')}>
            <Plus size={28} strokeWidth={3} />
          </div>
        </div>

        {/* Projects Link */}
        <div className="nav-item" onClick={goToProjects} style={{ cursor: 'pointer' }}>
          <Folder size={24} />
          <span>Projects</span>
        </div>
        
        {/* Notices Link */}
        <div className="nav-item" onClick={() => navigate('/notices')} style={{ cursor: 'pointer' }}>
          <Bell size={24} />
          <span>Notices</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;