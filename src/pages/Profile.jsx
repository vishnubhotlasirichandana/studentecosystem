import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Award, Mail, Calendar, CreditCard, Monitor } from 'lucide-react';
import { useUser } from '../context/UserContext';

const Profile = () => {
  const { user } = useUser();
  const navigate = useNavigate();

  const userImage = user.avatar || "https://api.dicebear.com/9.x/avataaars/svg?seed=Fallback";

  return (
    <div className="dashboard-container fade-in" style={{ backgroundColor: '#F3F4F6', minHeight: '100vh', overflowY: 'auto' }}>
      
      {/* Header Gradient */}
      <div style={{
        background: 'linear-gradient(135deg, #0B5CFF 0%, #3B82F6 100%)',
        height: '240px', // Increased height slightly
        padding: '24px', 
        color: 'white', 
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-start'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', maxWidth: '1200px', width: '100%', margin: '0 auto' }}>
          <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '8px', marginLeft: '-8px' }}>
            <ArrowLeft size={24} />
          </button>
          <h2 style={{ color: 'white', margin: 0, fontSize: '1.2rem' }}>Profile</h2>
        </div>
      </div>

      {/* Main Content Container */}
      <div style={{ 
        marginTop: '-80px', // Adjusted from -100px to prevent cutting
        padding: '0 24px 100px 24px', // Added bottom padding for scrolling
        maxWidth: '500px', 
        marginLeft: 'auto', 
        marginRight: 'auto',
        position: 'relative',
        zIndex: 10
      }}>
        
        {/* Main Profile Card */}
        <div className="auth-card" style={{ marginBottom: '20px', padding: '32px 24px', alignItems: 'center' }}>
          <img 
            src={userImage} 
            alt="Profile" 
            style={{ 
              width: '100px', 
              height: '100px', 
              borderRadius: '50%', 
              marginBottom: '16px', 
              border: '4px solid white', // Changed border to white for better contrast
              objectFit: 'cover',
              marginTop: '-50px', // Pulls avatar up slightly
              backgroundColor: 'white'
            }} 
          />
          <h2 style={{ fontSize: '1.25rem', marginBottom: '4px', textAlign: 'center' }}>{user.name}</h2>
          <p style={{ color: '#6B7280', marginBottom: '24px', textAlign: 'center' }}>{user.course}</p>
          
          <div style={{ width: '100%', height: '1px', backgroundColor: '#E5E7EB', marginBottom: '24px' }}></div>

          <div style={{ display: 'flex', justifyContent: 'space-around', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#4B5563' }}>
              <BookOpen size={20} color="#3B82F6" />
              <span style={{ fontSize: '0.9rem' }}>{user.coursesCount} courses</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#4B5563' }}>
              <Award size={20} color="#3B82F6" />
              <span style={{ fontSize: '0.9rem' }}>{user.projectsCount} projects</span>
            </div>
          </div>
        </div>

        {/* Info Card */}
        <div className="auth-card" style={{ alignItems: 'flex-start', marginBottom: '20px', padding: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '20px' }}>Personal Information</h3>
          
          <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Mail size={20} color="#9CA3AF" />
            </div>
            <div style={{ overflow: 'hidden' }}>
              <p style={{ fontSize: '0.8rem', color: '#6B7280' }}>Email</p>
              <p style={{ fontWeight: '500', color: '#1F2937', wordBreak: 'break-all' }}>{user.email}</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Monitor size={20} color="#9CA3AF" />
            </div>
            <div>
              <p style={{ fontSize: '0.8rem', color: '#6B7280' }}>Year of study</p>
              <p style={{ fontWeight: '500', color: '#1F2937' }}>{user.year}</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#F3F4F6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Calendar size={20} color="#9CA3AF" />
            </div>
            <div>
              <p style={{ fontSize: '0.8rem', color: '#6B7280' }}>Member Since</p>
              <p style={{ fontWeight: '500', color: '#1F2937' }}>{user.memberSince}</p>
            </div>
          </div>
        </div>

        {/* Skills Card */}
        <div className="auth-card" style={{ alignItems: 'flex-start', marginBottom: '20px', padding: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '16px' }}>Skills</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {user.skills && user.skills.length > 0 ? (
              user.skills.map((skill, index) => (
                <span key={index} style={{ padding: '6px 16px', borderRadius: '8px', border: '1px solid #E5E7EB', fontSize: '0.9rem', color: '#374151', background: 'white' }}>
                  {skill}
                </span>
              ))
            ) : <span style={{ color: '#9CA3AF' }}>No skills added</span>}
          </div>
        </div>

        {/* Achievements Card */}
        <div className="auth-card" style={{ alignItems: 'flex-start', marginBottom: '20px', padding: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '20px' }}>Achievements</h3>
          {user.achievements.map((item) => (
            <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <Award size={24} color="#F59E0B" />
              <span style={{ color: '#374151', fontWeight: '500' }}>{item.title}</span>
            </div>
          ))}
        </div>

        {/* Wallet Card */}
        <div style={{ background: '#DCFCE7', borderRadius: '24px', padding: '20px', display: 'flex', alignItems: 'center', gap: '16px', border: '1px solid #BBF7D0' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#86EFAC', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
            <CreditCard size={24} />
          </div>
          <div>
            <p style={{ fontSize: '0.9rem', color: '#166534' }}>Student Wallet</p>
            <p style={{ fontSize: '1.1rem', fontWeight: '600', color: '#14532D' }}>{user.walletBalance.toFixed(2)}</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;