import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate('/onboarding'), 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="center-content fade-in">
      <div className="splash-circle">
        <GraduationCap size={56} color="white" strokeWidth={1.5} />
      </div>
    </div>
  );
};
export default Splash;