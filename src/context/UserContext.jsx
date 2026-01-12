import React, { createContext, useState, useContext } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  // Default Initial State (Guest Mode)
  const [user, setUser] = useState({
    name: "Guest Student",
    email: "guest@student.ecosystem.ac.uk",
    course: "Computer Science",
    year: "1st Year",
    avatar: null,
    skills: ["React", "JavaScript"], // Default skills
    achievements: [
      { id: 1, title: "Early Adopter" },
      { id: 2, title: "Project Leader" },
      { id: 3, title: "Study Streak" }
    ],
    walletBalance: 125.50,
    coursesCount: 5,
    projectsCount: 3,
    memberSince: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    isAuthenticated: false
  });

  const loginUser = (userData) => {
    setUser((prev) => ({ 
      ...prev, 
      ...userData, 
      isAuthenticated: true 
    }));
  };

  const logoutUser = () => {
    setUser((prev) => ({ 
      ...prev, 
      isAuthenticated: false 
    }));
  };

  return (
    <UserContext.Provider value={{ user, loginUser, logoutUser }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);