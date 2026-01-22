import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Search, Users, Home, Briefcase, Plus, Folder, Bell 
} from 'lucide-react';

const Notices = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('ARU Students');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock Data
  const notices = [
    {
      id: 1,
      title: "Semester Exam Schedule Released",
      dept: "Academic office",
      time: "2 hours ago",
      desc: "The examination schedule for the current semester has been published. Please check your student portal for details.",
      audience: "All ARU students",
      category: "Academic",
      image: "https://thumbs.dreamstime.com/b/exam-test-school-final-physical-checkup-doctor-calendar-d-illustration-79893131.jpg", 
      type: "ARU Students"
    },
    {
      id: 2,
      title: "Tech Talk: Introduction to AI",
      dept: "CS Department",
      time: "2 hours ago",
      desc: "Join our special guest speaker from OpenAI for an exciting talk on the future of artificial intelligence and machine learning.",
      audience: "All ARU students",
      category: "Events",
      image: "https://img.freepik.com/free-photo/robot-handshake-human-background-futuristic-digital-age_53876-129770.jpg", 
      type: "All Students"
    },
    {
      id: 3,
      title: "Career Fair Next Week",
      dept: "Career Services",
      time: "1 day ago",
      desc: "Microsoft, Google, Amazon, and many startups. Network with employers, explore internship opportunities.",
      audience: "All ARU students",
      category: "Academic",
      image: "https://img.freepik.com/free-photo/group-people-working-out-business-plan-office_1303-15866.jpg", 
      type: "All Students"
    },
    {
      id: 4,
      title: "CS Department Workshop Series",
      dept: "CS Department",
      time: "2 days ago",
      desc: "Topics in software engineering, cloud computing, and cybersecurity. Register by Friday!",
      audience: "All ARU students",
      category: "Academic",
      image: "https://img.freepik.com/free-photo/programming-background-with-person-working-with-codes-computer_23-2150010125.jpg", 
      type: "ARU Students"
    },
    {
      id: 5,
      title: "Library Hours Extended",
      dept: "Library Administration",
      time: "1 day ago",
      desc: "The examination schedule for the current semester has been published. Please check your student portal for details.",
      audience: "All ARU students",
      category: "Academic",
      image: "https://img.freepik.com/free-photo/abundant-collection-antique-books-wooden-shelves-generated-by-ai_188544-29660.jpg", 
      type: "ARU Students"
    }
  ];

  // Filtering Logic
  const filteredNotices = notices.filter(notice => {
    const matchesSearch = notice.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'All Students' ? true : notice.type === 'ARU Students'; 
    return matchesSearch && matchesTab;
  });

  return (
    <div className="dashboard-container fade-in" style={{ backgroundColor: '#EEF6FF' }}>
      
      {/* --- Header Section --- */}
      <div className="notices-header">
        <div className="header-top-row">
          <button onClick={() => navigate(-1)} className="icon-btn-white">
            <ArrowLeft size={24} color="white" />
          </button>
          <h2>Notice Board</h2>
          <div style={{ width: 24 }}></div>
        </div>

        <div className="search-container">
          <Search size={20} color="white" />
          <input 
            type="text" 
            placeholder="Search notices and events.." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* --- Tabs --- */}
      <div className="tabs-wrapper">
        <div className="notice-tabs">
          <button 
            className={`notice-tab ${activeTab === 'ARU Students' ? 'active' : ''}`}
            onClick={() => setActiveTab('ARU Students')}
          >
            ARU Students
          </button>
          <button 
            className={`notice-tab ${activeTab === 'All Students' ? 'active' : ''}`}
            onClick={() => setActiveTab('All Students')}
          >
            All Students
          </button>
        </div>
      </div>

      {/* --- Scrollable Content --- */}
      <div className="scroll-content" style={{ paddingBottom: '120px' }}>
        <div className="content-padding">
          {filteredNotices.map(notice => (
            <div key={notice.id} className="notice-card fade-in">
              
              {/* Image Banner */}
              <div className="notice-image-container">
                <img src={notice.image} alt={notice.title} className="notice-image" />
                <span className={`category-badge ${notice.category === 'Events' ? 'purple' : 'blue'}`}>
                  {notice.category}
                </span>
              </div>

              {/* Content */}
              <div className="notice-content">
                <h3 className="notice-title">{notice.title}</h3>
                <div className="notice-meta">
                  <span>{notice.dept}</span>
                  <span className="dot-sep">•</span>
                  <span>{notice.time}</span>
                </div>
                <p className="notice-desc">{notice.desc}</p>
                
                <div className="notice-footer">
                  <Users size={16} color="#9CA3AF" />
                  <span>{notice.audience}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- Bottom Navigation --- */}
      <div className="bottom-nav">
        <div className="nav-item" onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>
          <Home size={24} strokeWidth={2.5} />
          <span>Home</span>
        </div>
        
        <div className="nav-item" onClick={() => navigate('/jobs')} style={{ cursor: 'pointer' }}>
          <Briefcase size={24} />
          <span>Jobs</span>
        </div>
        
        {/* Updated Create Post Button */}
        <div className="fab-container">
          <div className="fab-btn" onClick={() => navigate('/create-post')}>
            <Plus size={28} strokeWidth={3} />
          </div>
        </div>

        <div className="nav-item" onClick={() => navigate('/projects')} style={{ cursor: 'pointer' }}>
          <Folder size={24} />
          <span>Projects</span>
        </div>

        {/* Active State for Notices */}
        <div className="nav-item active-blue" onClick={() => navigate('/notices')} style={{ cursor: 'pointer' }}>
          <Bell size={24} strokeWidth={2.5} />
          <span>Notices</span>
        </div>
      </div>
    </div>
  );
};

export default Notices;