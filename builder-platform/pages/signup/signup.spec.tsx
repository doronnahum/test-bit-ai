import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { useAuth } from '@doronnahum/builder-platform.hooks.use-auth';
import { Signup } from './signup.js'; // Changed to .js extension
import styles from './signup.module.scss';
import { vi } from 'vitest';

// Mock the useAuth hook
vi.mock('@doronnahum/builder-platform.hooks.use-auth', () => ({
  useAuth: vi.fn(),
}));

describe('Signup Component', () => {
  it('renders the signup form', () => {
    (useAuth as vi.Mock).mockReturnValue({
      user: null,
      loading: false,
      signup: vi.fn(),
    });
    const { container } = render(
      <MemoryRouter>
        <Signup />
      </MemoryRouter>
    );

    expect(container.querySelector('form')).toBeInTheDocument();
    expect(container.querySelector('input[name="name"]')).toBeInTheDocument();
    expect(container.querySelector('input[name="email"]')).toBeInTheDocument();
    expect(container.querySelector('input[name="password"]')).toBeInTheDocument();
  });

  it('displays an error message if any field is empty on submit', async () => {
    (useAuth as vi.Mock).mockReturnValue({
      user: null,
      loading: false,
      signup: vi.fn(),
    });

    const { container } = render(
      <MemoryRouter>
        <Signup />
      </MemoryRouter>
    );
    const submitButton = container.querySelector('button[type="submit"]');
    fireEvent.click(submitButton as Element);

    await waitFor(() => {
      expect(container.querySelector(`.${styles.errorMessage}`)).toBeInTheDocument();
    });
  });

  it('calls the signup function with the correct data when the form is submitted', async () => {
    const signupMock = vi.fn().mockResolvedValue(undefined);
    (useAuth as vi.Mock).mockReturnValue({
      user: null,
      loading: false,
      signup: signupMock,
    });

    const { container } = render(
      <MemoryRouter>
        <Signup />
      </MemoryRouter>
    );
    const nameInput = container.querySelector<HTMLInputElement>('input[name="name"]');
    const emailInput = container.querySelector<HTMLInputElement>('input[name="email"]');
    const passwordInput = container.querySelector<HTMLInputElement>('input[name="password"]');
    const submitButton = container.querySelector('button[type="submit"]');

    fireEvent.change(nameInput as Element, { target: { value: 'Test User' } });
    fireEvent.change(emailInput as Element, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput as Element, { target: { value: 'password123' } });
    fireEvent.click(submitButton as Element);

    await waitFor(() => {
      expect(signupMock).toHaveBeenCalledWith({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
      });
    });
  });
});