import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Search, Briefcase, MapPin, Clock, 
  DollarSign, Home, Plus, Folder, Bell 
} from 'lucide-react';

const Jobs = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  // Mock Data
  const jobs = [
    {
      id: 1,
      title: "Software Engineering Intern",
      company: "Google",
      type: "Internship",
      tags: ["Python", "Java", "Database"],
      location: "London, UK",
      duration: "3 months",
      salary: "2,500/month GBP",
      posted: "2 days ago"
    },
    {
      id: 2,
      title: "Frontend Developer",
      company: "Meta",
      type: "Part-time",
      tags: ["React", "CSS", "Database"],
      location: "Remote",
      duration: "6 months",
      salary: "2,000/month GBP",
      posted: "1 week ago"
    },
    {
      id: 3,
      title: "Data Science Intern",
      company: "Spotify",
      type: "Internship",
      tags: ["SQL", "Python"],
      location: "London, UK",
      duration: "4 months",
      salary: "2,800/month GBP",
      posted: "5 days ago"
    },
    {
      id: 4,
      title: "UI/UX Designer",
      company: "Apple",
      type: "Contract",
      tags: ["Figma", "Design", "Prototyping"],
      location: "Manchester, UK",
      duration: "12 months",
      salary: "3,200/month GBP",
      posted: "3 days ago"
    }
  ];

  const filteredJobs = jobs.filter(job => {
    const term = searchTerm.toLowerCase();
    return (
      job.title.toLowerCase().includes(term) ||
      job.company.toLowerCase().includes(term) ||
      job.tags.some(tag => tag.toLowerCase().includes(term))
    );
  });

  return (
    <div className="dashboard-container fade-in" style={{ backgroundColor: '#EEF6FF' }}>
      
      {/* --- Header Section --- */}
      <div className="jobs-header">
        <div className="header-top-row">
          <button onClick={() => navigate(-1)} className="icon-btn-white">
            <ArrowLeft size={24} color="white" />
          </button>
          <h2>Jobs & Careers</h2>
          <div style={{ width: 24 }}></div>
        </div>

        <div className="search-container">
          <Search size={20} color="#9CA3AF" />
          <input 
            type="text" 
            placeholder="Search jobs (e.g., Google, React)..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* --- Scrollable Content --- */}
      <div className="scroll-content" style={{ marginTop: '-20px', paddingBottom: '120px' }}>
        <div className="content-padding">
          {filteredJobs.length > 0 ? (
            filteredJobs.map(job => (
              <div key={job.id} className="job-card fade-in">
                <div className="job-card-header">
                  <div className="job-icon-box">
                    <Briefcase size={24} color="white" />
                  </div>
                  <div className="job-title-box">
                    <h3>{job.title}</h3>
                    <p>{job.company}</p>
                  </div>
                  <span className="status-pill">{job.type}</span>
                </div>

                <div className="tag-row">
                  {job.tags.map((tag, i) => (
                    <span key={i} className="job-tag">{tag}</span>
                  ))}
                </div>

                <div className="job-details-grid">
                  <div className="detail-item"><MapPin size={16} /> {job.location}</div>
                  <div className="detail-item"><Clock size={16} /> {job.duration}</div>
                  <div className="detail-item"><DollarSign size={16} /> {job.salary}</div>
                  <div className="detail-item time-posted">{job.posted}</div>
                </div>

                <button className="apply-btn">Apply Now</button>
              </div>
            ))
          ) : (
            <div style={{ textAlign: 'center', marginTop: '40px', color: '#6B7280' }}>
              <p>No jobs found matching "{searchTerm}"</p>
            </div>
          )}
        </div>
      </div>

      {/* --- Bottom Navigation --- */}
      <div className="bottom-nav">
        <div className="nav-item" onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>
          <Home size={24} strokeWidth={2.5} />
          <span>Home</span>
        </div>
        
        <div className="nav-item active-red">
          <Briefcase size={24} strokeWidth={2.5} />
          <span>Jobs</span>
        </div>
        
        {/* Floating Plus Button - Updated to Navigate to Create Post */}
        <div className="fab-container">
          <div className="fab-btn" onClick={() => navigate('/create-post')}>
            <Plus size={28} strokeWidth={3} />
          </div>
        </div>

        <div className="nav-item" onClick={() => navigate('/projects')} style={{ cursor: 'pointer' }}>
          <Folder size={24} />
          <span>Projects</span>
        </div>

        <div className="nav-item" onClick={() => navigate('/notices')} style={{ cursor: 'pointer' }}>
            <Bell size={24} />
            <span>Notices</span>
        </div>
      </div>
    </div>
  );
};

export default Jobs;