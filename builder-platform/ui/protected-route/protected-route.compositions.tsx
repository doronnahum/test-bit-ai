import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { Link } from '@doronnahum/design.navigation.link';
import { ProtectedRoute } from './protected-route.js';

const pageStyle: React.CSSProperties = {
  padding: '20px',
  fontFamily: 'sans-serif',
  border: '1px solid #e0e0e0',
  borderRadius: '8px',
  margin: '1rem',
  backgroundColor: '#f9f9f9',
};

const navStyle: React.CSSProperties = {
  display: 'flex',
  gap: '20px',
  paddingBottom: '16px',
  marginBottom: '16px',
  borderBottom: '1px solid #e0e0e0',
};

const CurrentLocation = () => {
  const location = useLocation();
  return (
    <p style={{ marginTop: '20px', color: '#555', fontSize: '0.9em' }}>
      Current path: <code>{location.pathname}</code>
    </p>
  );
};

const LoginPage = () => (
  <div style={pageStyle}>
    <h2>Login Page</h2>
    <p>You have been redirected here because you are not authenticated.</p>
    <CurrentLocation />
    <Link href="/">Back to Home</Link>
  </div>
);

const DashboardPage = () => (
  <div style={pageStyle}>
    <h2>User Dashboard</h2>
    <p>
      If you can see this, it means you are an authenticated user.
    </p>
    <CurrentLocation />
  </div>
);

const AdminPage = () => (
  <div style={pageStyle}>
    <h2>Admin Panel</h2>
    <p>
      If you can see this, it means you are an authenticated user with the 'admin' role.
    </p>
    <CurrentLocation />
  </div>
);

const HomePage = () => (
  <div style={pageStyle}>
    <h2>Home Page</h2>
    <p>This page is public. Try accessing the protected pages below.</p>
    <p style={{ fontSize: '0.9em', color: '#777' }}>
      (Note: In this mock environment, you are not logged in, so all attempts will redirect to /login).
    </p>
    <CurrentLocation />
  </div>
);

export const InteractiveProtectedRouteDemo = () => {
  return (
    <MockProvider>
      <div style={{ fontFamily: 'sans-serif', padding: '1rem' }}>
        <nav style={navStyle}>
          <Link href="/">Home</Link>
          <Link href="/dashboard">Dashboard (Auth required)</Link>
          <Link href="/admin">Admin Panel (Admin role required)</Link>
        </nav>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute redirectTo="/login">
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute redirectTo="/login" allowedRoles={['admin']}>
                <AdminPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </MockProvider>
  );
};