import React, { createContext, useContext, useState, useEffect } from 'react';
import { adminLoginApi, adminLogoutApi, getAdminMeApi } from '../services/adminApi';

const AdminAuthContext = createContext();

export const AdminAuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuthStatus = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('admin_access_token');
      if (token) {
        const response = await getAdminMeApi();
        if (response && response.success) {
          setAdmin(response.data);
        } else {
          setAdmin(null);
        }
      } else {
        setAdmin(null);
      }
    } catch (err) {
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const login = async (credentials) => {
    const response = await adminLoginApi(credentials);
    if (response && response.success) {
      const { admin: adminData, accessToken } = response.data;
      localStorage.setItem('admin_access_token', accessToken);
      setAdmin(adminData);
      return response;
    }
    throw new Error(response?.message || 'Login failed.');
  };

  const logout = async () => {
    try {
      await adminLogoutApi();
    } catch (e) {}
    localStorage.removeItem('admin_access_token');
    setAdmin(null);
  };

  const updateAdminState = (updatedData) => {
    setAdmin((prev) => ({ ...prev, ...updatedData }));
  };

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        isAuthenticated: !!admin,
        loading,
        login,
        logout,
        updateAdminState,
        refreshAuth: checkAuthStatus
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
};
