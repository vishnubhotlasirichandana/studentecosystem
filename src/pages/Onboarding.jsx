import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Onboarding = () => {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();

  const slides = [
    { 
      // Updated Image
      img: "https://www.sarvottamnoida.com/admin/AssetsUpload/BlogsImage/119005d4bestudy%20marter%20not%20longer.jpg", 
      title: "Learn Smarter", 
      desc: "Access course notes, track progress, and study efficiently." 
    },
    { 
      img: "https://img.freepik.com/free-vector/business-team-brainstorming-discussing-startup-project_74855-6909.jpg", 
      title: "Grow your career", 
      desc: "Find jobs, projects, and exclusive opportunities." 
    },
    { 
      img: "https://img.freepik.com/free-vector/happy-diverse-students-celebrating-graduation-from-school_74855-5853.jpg", 
      title: "Stay Connected", 
      desc: "Events, notices, and communities at your fingertips." 
    }
  ];

  const handleNext = () => {
    if (index < slides.length - 1) setIndex(index + 1);
    else navigate('/login');
  };

  return (
    <div className="center-content fade-in">
      <img src={slides[index].img} alt="Illustration" className="slide-image" />
      <h2>{slides[index].title}</h2>
      <p style={{ maxWidth: '280px' }}>{slides[index].desc}</p>
      
      <div className="pagination">
        {slides.map((_, i) => (
          <div key={i} className={`dot ${i === index ? 'active' : ''}`} onClick={() => setIndex(i)} />
        ))}
      </div>

      <button className="primary-btn" onClick={handleNext}>
        {index === slides.length - 1 ? "Continue" : "Next"}
      </button>
    </div>
  );
};

export default Onboarding;