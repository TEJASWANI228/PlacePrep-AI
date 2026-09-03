import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('placeprep_token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get('/users/me');
        setUser(res.data);
      } catch (err) {
        console.warn("Using default demo user state");
        // Fallback demo user if backend offline
        setUser({
          id: "demo_student_id",
          full_name: "Tejaswani Patil",
          email: "tejaswani@placeprep.ai",
          college: "National Institute of Technology",
          branch: "Computer Science & Engineering",
          graduation_year: "2026",
          year: "3rd Year",
          skills: ["C++", "Python", "React", "SQL", "DBMS"],
          target_role: "Software Developer",
          target_companies: ["Google", "Microsoft", "Amazon", "Adobe"],
          self_assessment: {
            "DSA": 4, "Programming": 4, "DBMS": 3, "Operating Systems": 3,
            "Computer Networks": 3, "OOP": 4, "Aptitude": 4, "Communication": 4
          },
          readiness_score: 78
        });
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [token]);

  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      const { access_token, user: userData } = res.data;
      localStorage.setItem('placeprep_token', access_token);
      setToken(access_token);
      setUser(userData);
      return userData;
    } catch (err) {
      throw new Error(err.response?.data?.detail || "Login failed");
    }
  };

  const register = async (formData) => {
    try {
      const res = await api.post('/auth/register', formData);
      const { access_token, user: userData } = res.data;
      localStorage.setItem('placeprep_token', access_token);
      setToken(access_token);
      setUser(userData);
      return userData;
    } catch (err) {
      throw new Error(err.response?.data?.detail || "Registration failed");
    }
  };

  const updateProfile = async (profileData) => {
    try {
      const res = await api.put('/users/profile', profileData);
      setUser(res.data);
      return res.data;
    } catch (err) {
      throw new Error("Failed to update profile");
    }
  };

  const completeOnboarding = async (onboardingData) => {
    try {
      const res = await api.post('/users/onboarding', onboardingData);
      if (res.data.user) setUser(res.data.user);
      return res.data;
    } catch (err) {
      // Local fallback update
      setUser(prev => ({ ...prev, ...onboardingData }));
    }
  };

  const logout = () => {
    localStorage.removeItem('placeprep_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateProfile, completeOnboarding }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
