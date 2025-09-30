import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { mockUser } from '@doronnahum/builder-platform.entities.user';
import { UserBar } from './user-bar.js';
import styles from './user-bar.module.scss';
import type { UserBarMenuItem } from './user-bar-menu-item-type.js';

describe('UserBar', () => {
  it('renders login and signup buttons when logged out', () => {
    const { container } = render(
      <MockProvider>
        <UserBar />
      </MockProvider>
    );

    expect(container.querySelector(`.${styles.loginLink}`)).toBeInTheDocument();
    expect(screen.getByText('Get started')).toBeInTheDocument();
  });

  it('renders user avatar and opens dropdown when logged in', () => {
    const testUser = mockUser({ username: 'Test User', email: 'test@example.com' });
    const menuItems: UserBarMenuItem[] = [{ label: 'Profile', href: '/profile' }];

    const { container } = render(
      <MockProvider>
        <UserBar mockUser={testUser} menuItems={menuItems} />
      </MockProvider>
    );

    const avatarTrigger = container.querySelector(`.${styles.avatarTrigger}`);
    expect(avatarTrigger).toBeInTheDocument();

    fireEvent.click(avatarTrigger as Element);

    const profileLink = screen.getByText('Profile');
    expect(profileLink).toBeInTheDocument();
  });

  it('filters menu items based on user roles', () => {
    const testUser = mockUser({ username: 'Test User', email: 'test@example.com', roles: ['admin'] });
    const menuItems: UserBarMenuItem[] = [
      { label: 'Profile', href: '/profile' },
      { label: 'Admin Panel', href: '/admin', allowedRoles: ['admin'] },
    ];
    const { container } = render(
      <MockProvider>
        <UserBar mockUser={testUser} menuItems={menuItems} />
      </MockProvider>
    );

    const avatarTrigger = container.querySelector(`.${styles.avatarTrigger}`);
    fireEvent.click(avatarTrigger as Element);
    expect(screen.getByText('Admin Panel')).toBeInTheDocument();
  });
});