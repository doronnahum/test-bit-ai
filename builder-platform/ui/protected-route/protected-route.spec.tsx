import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { useAuth } from '@doronnahum/builder-platform.hooks.use-auth';
import { mockUser } from '@doronnahum/builder-platform.entities.user';
import { vi, type Mock } from 'vitest';
import { ProtectedRoute } from './protected-route.js';
import styles from './protected-route.module.scss';

vi.mock('@doronnahum/builder-platform.hooks.use-auth');

const MockAuth = useAuth as Mock;

const renderWithRouter = (
  ui: React.ReactElement,
  { route = '/' } = {}
) => {
  // MockProvider by default includes a MemoryRouter, so we disable it to provide our own.
  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <MockProvider noRouter>
      <MemoryRouter initialEntries={[route]}>
        {children}
      </MemoryRouter>
    </MockProvider>
  );
  return render(ui, { wrapper });
};

describe('ProtectedRoute', () => {
  it('should render children if user is authenticated', () => {
    MockAuth.mockReturnValue({ user: mockUser({ userId: '123' }), loading: false } as any);
    renderWithRouter(
      <Routes>
        <Route path="/" element={
          <ProtectedRoute>
            <div>Protected Content</div>
          </ProtectedRoute>
        } />
      </Routes>
    );
    expect(screen.getByText('Protected Content')).toBeInTheDocument();
  });

  it('should redirect to redirectTo if user is not authenticated', () => {
    MockAuth.mockReturnValue({ user: null, loading: false } as any);
    renderWithRouter(
      <Routes>
        <Route path="/" element={
          <ProtectedRoute redirectTo="/login">
            <div>Protected Content</div>
          </ProtectedRoute>
        } />
        <Route path="/login" element={<div>Login Page</div>} />
      </Routes>,
      { route: '/' }
    );
    expect(screen.getByText('Login Page')).toBeInTheDocument();
  });

  it('should display loading spinner while authenticating', () => {
    MockAuth.mockReturnValue({ user: null, loading: true } as any);
    renderWithRouter(
      <Routes>
        <Route path="/" element={
          <ProtectedRoute redirectTo="/login">
            <div>Protected Content</div>
          </ProtectedRoute>
        } />
        </Routes>
    );
    expect(document.querySelector(`.${styles.loadingContainer}`)).toBeInTheDocument();
    expect(screen.getByText('Loading page...')).toBeInTheDocument();
  });

  it('should render children if user has required role', () => {
    MockAuth.mockReturnValue({ user: mockUser({ userId: '123', roles: ['admin'] }), loading: false } as any);
    renderWithRouter(
      <Routes>
        <Route path="/" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <div>Admin Content</div>
          </ProtectedRoute>
        } />
      </Routes>
    );
    expect(screen.getByText('Admin Content')).toBeInTheDocument();
  });

  it('should redirect if user does not have required role', () => {
    MockAuth.mockReturnValue({ user: mockUser({ userId: '123', roles: ['viewer'] }), loading: false } as any);
    renderWithRouter(
      <Routes>
        <Route path="/" element={
          <ProtectedRoute redirectTo="/unauthorized" allowedRoles={['admin']}>
            <div>Admin Content</div>
          </ProtectedRoute>
        } />
        <Route path="/unauthorized" element={<div>Unauthorized Page</div>} />
      </Routes>,
      { route: '/' }
    );
    expect(screen.getByText('Unauthorized Page')).toBeInTheDocument();
  });
});