import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  ArrowLeft, Search, FileText, Calendar, Users, 
  Home, Briefcase, Plus, Folder, Bell, Clock 
} from 'lucide-react';

const Projects = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Hook to detect route changes
  const [searchTerm, setSearchTerm] = useState('');
  const [appliedProject, setAppliedProject] = useState(null);

  // --- NAVIGATION FIX (ROBUST) ---
  useEffect(() => {
    const timer = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 10); 

    // Reset application state every time we visit
    setAppliedProject(null);
    setSearchTerm('');

    return () => clearTimeout(timer);
  }, [location]); 

  const projects = [
    {
      id: 1,
      title: "E-commerce Platform Development",
      org: "TechCorp Solutions",
      status: "Open",
      desc: "Build a modern e-commerce platform using React and Node.js. Great opportunity for web development experience.",
      tags: ["React", "Node.js", "MongoDB"],
      mode: "Virtual",
      duration: "3 months"
    },
    {
      id: 2,
      title: "Mobile App for Health Care",
      org: "MidTech Innovations",
      status: "Open",
      desc: "Develop a mobile application for patient management and appointment scheduling.",
      tags: ["React Native", "Firebase", "UI/UX"],
      mode: "Hybrid",
      duration: "6 months"
    },
    {
      id: 3,
      title: "Data Analysis Dashboard",
      org: "FinData Systems",
      status: "Open",
      desc: "Create interactive dashboards for business intelligence and data visualization.",
      tags: ["Python", "D3.js", "SQL"],
      mode: "Virtual",
      duration: "4 months"
    }
  ];

  const handleJoin = (project) => {
    setAppliedProject(project);
    setTimeout(() => window.scrollTo(0, 0), 10);
  };

  const filteredProjects = projects.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="dashboard-container fade-in" style={{ backgroundColor: '#EEF6FF', minHeight: '100vh' }}>
      
      {/* Header */}
      <div className="projects-header">
        <div className="header-top-row">
          <button 
            onClick={() => appliedProject ? setAppliedProject(null) : navigate(-1)} 
            className="icon-btn-white"
          >
            <ArrowLeft size={24} color="white" />
          </button>
          <h2>Project Hub</h2>
          <div style={{ width: 24 }}></div>
        </div>

        {!appliedProject && (
          <div className="search-container">
            <Search size={20} color="white" />
            <input 
              type="text" 
              placeholder="Search projects.." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="scroll-content" style={{ marginTop: appliedProject ? '-40px' : '-20px', paddingBottom: '120px' }}>
        <div className="content-padding">
          
          {!appliedProject ? (
            /* --- LIST VIEW --- */
            filteredProjects.map(project => (
              <div key={project.id} className="project-card fade-in">
                <div className="project-header-row">
                  <div className="project-icon-box">
                    <FileText size={24} color="white" />
                  </div>
                  <div className="project-title-box">
                    <h3>{project.title}</h3>
                    <p>{project.org}</p>
                  </div>
                  <span className="status-pill-green">{project.status}</span>
                </div>

                <p className="project-desc">{project.desc}</p>
                <div className="tag-row">
                  {project.tags.map((tag, i) => <span key={i} className="project-tag">{tag}</span>)}
                </div>

                <div className="project-meta-row">
                  <div className="meta-item"><Users size={16} /> {project.mode}</div>
                  <div className="meta-item"><Calendar size={16} /> {project.duration}</div>
                </div>

                <button className="join-project-btn" onClick={() => handleJoin(project)}>Join Project</button>
              </div>
            ))
          ) : (
            /* --- SUCCESS VIEW --- */
            <div className="success-view fade-in">
              <div className="success-icon-circle"><Clock size={32} color="#D97706" /></div>
              <h2 className="success-title">Application Submitted!</h2>
              <p className="success-text">Your request to join this project is pending approval from this project owner.</p>

              <div className="project-summary-card">
                <div className="project-header-row">
                  <div className="project-icon-box small"><FileText size={20} color="white" /></div>
                  <div className="project-title-box">
                    <h3 style={{fontSize: '0.95rem'}}>{appliedProject.title}</h3>
                    <p>{appliedProject.org}</p>
                  </div>
                </div>
                <p className="project-desc small">{appliedProject.desc}</p>
                <div className="tag-row">
                  {appliedProject.tags.map((tag, i) => <span key={i} className="project-tag small">{tag}</span>)}
                </div>
              </div>

              <div className="status-info-box">
                <div className="info-header"><Clock size={20} color="#D97706" /><h4>Waiting for Approval</h4></div>
                <p>You'll receive a notification once the project owner reviews your application. This usually takes 1-3 business days.</p>
              </div>

              <button className="primary-purple-btn" onClick={() => navigate('/dashboard')}>Go to Dashboard</button>
              <button className="secondary-outline-btn" onClick={() => setAppliedProject(null)}>Browse Other Projects</button>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="bottom-nav">
        <div className="nav-item" onClick={() => navigate('/dashboard')} style={{ cursor: 'pointer' }}>
            <Home size={24} /><span>Home</span>
        </div>
        <div className="nav-item" onClick={() => navigate('/jobs')} style={{ cursor: 'pointer' }}>
            <Briefcase size={24} /><span>Jobs</span>
        </div>
        
        {/* Updated Create Post Button */}
        <div className="fab-container">
            <div className="fab-btn" onClick={() => navigate('/create-post')}>
              <Plus size={28} strokeWidth={3} />
            </div>
        </div>
        
        <div className="nav-item active-blue" onClick={() => navigate('/projects')} style={{ cursor: 'pointer' }}>
            <Folder size={24} strokeWidth={2.5} /><span>Projects</span>
        </div>
        
        <div className="nav-item" onClick={() => navigate('/notices')} style={{ cursor: 'pointer' }}>
            <Bell size={24} /><span>Notices</span>
        </div>
      </div>
    </div>
  );
};

export default Projects;