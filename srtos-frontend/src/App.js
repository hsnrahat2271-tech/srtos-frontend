import React, { useState, useContext } from 'react';
import { AuthContext, AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import './App.css';

function AppContent() {
  const { user, loading } = useContext(AuthContext);
  const [currentPage, setCurrentPage] = useState('login');

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>;
  }

  if (!user || !user.token) {
    // Show login/register pages
    if (currentPage === 'register') {
      return (
        <Register
          onRegisterSuccess={() => setCurrentPage('dashboard')}
          onSwitchToLogin={() => setCurrentPage('login')}
        />
      );
    }
    return (
      <Login
        onLoginSuccess={() => setCurrentPage('dashboard')}
        onSwitchToRegister={() => setCurrentPage('register')}
      />
    );
  }

  // User is logged in - show dashboard
  return <Dashboard />;
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;