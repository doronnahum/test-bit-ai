import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { useAuth } from '@doronnahum/builder-platform.hooks.use-auth';
import styles from './login.module.scss';
import { Login } from './login.js';

const mockLogin = vi.fn();
vi.mock('@doronnahum/builder-platform.hooks.use-auth', () => ({
  useAuth: () => ({
    user: null,
    login: mockLogin,
    loading: false,
    error: null,
  }),
}));

describe('Login Component', () => {
  beforeEach(() => {
    mockLogin.mockReset();
  });

  it('should render the login form', () => {
    const { container } = render(
      <MockProvider>
        <Login />
      </MockProvider>
    );

    expect(container.querySelector('form')).toBeInTheDocument();
    expect(container.querySelector('input[type="email"]')).toBeInTheDocument();
    expect(container.querySelector('input[type="password"]')).toBeInTheDocument();
    expect(container.querySelector('button[type="submit"]')).toBeInTheDocument();
  });

  it('should display an error message if the form is submitted with empty fields', async () => {
    const { container } = render(
      <MockProvider>
        <Login />
      </MockProvider>
    );

    const submitButton = container.querySelector('button[type="submit"]');
    if (submitButton) {
      fireEvent.click(submitButton);
    }

    await waitFor(() => {
      expect(container.querySelector(`.${styles.error}`)).toBeInTheDocument();
    });
  });

  it('should call the login function with the correct email and password when the form is submitted', async () => {
    const { container } = render(
      <MockProvider>
        <Login />
      </MockProvider>
    );

    const emailInput = container.querySelector('input[type="email"]') as HTMLInputElement;
    const passwordInput = container.querySelector('input[type="password"]') as HTMLInputElement;
    const submitButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;

    if (emailInput && passwordInput && submitButton) {
      fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
      fireEvent.change(passwordInput, { target: { value: 'password123' } });
      fireEvent.click(submitButton);
    }

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
      });
    });
  });
});