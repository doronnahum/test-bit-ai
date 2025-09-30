import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { mockUser } from '@doronnahum/builder-platform.entities.user';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import type { UserBarMenuItem } from './user-bar-menu-item-type.js';
import { UserBar } from './user-bar.js';

// A styled container to simulate a header environment for the UserBar.
const HeaderSimulation = ({
  children,
  height = '100px',
}: {
  children: React.ReactNode;
  height?: string;
}) => (
  <div
    style={{
      height,
      backgroundColor: 'var(--colors-surface-background)',
      padding: '16px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
    }}
  >
    <div
      style={{
        width: '100%',
        padding: '8px 16px',
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        backgroundColor: 'var(--colors-surface-primary)',
        borderRadius: 'var(--borders-radius-medium)',
        boxShadow: 'var(--effects-shadows-small)',
      }}
    >
      {children}
    </div>
  </div>
);

/**
 * Logged-out state of the UserBar, showing Login and "Get started" CTAs.
 */
export const LoggedOutUserBar = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <HeaderSimulation>
          <UserBar />
        </HeaderSimulation>
      </MockProvider>
    </DoronnahumTheme>
  );
};

// Define menu items for a standard logged-in user.
const sampleMenuItems: UserBarMenuItem[] = [
  { label: 'My Projects', href: '/projects' },
  { label: 'Account Settings', href: '/settings' },
  { label: 'Help Center', href: '/help' },
];

// Mock a regular user.
const regularUser = mockUser({
  username: 'Johnathan Doe',
  email: 'johnathan.doe@example.com',
  imageUrl:
    'https://images.unsplash.com/photo-1476357471311-43c0db9fb2b4?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxfHxNb2Rlcm4lMjBidWlsZGVyJTIwYXBwJTIwdXNlciUyMGludGVyZmFjZXxlbnwxfDB8fGJsdWV8MTc1OTE2Njc1NXww&ixlib=rb-4.1.0',
  roles: ['user'],
});

/**
 * Logged-in state for a standard user, showing avatar and dropdown menu.
 */
export const LoggedInUserBar = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <HeaderSimulation height="350px">
          <UserBar mockUser={regularUser} menuItems={sampleMenuItems} />
        </HeaderSimulation>
      </MockProvider>
    </DoronnahumTheme>
  );
};

// Extend menu items to include an admin-only option.
const menuItemsWithAdmin: UserBarMenuItem[] = [
  ...sampleMenuItems,
  { label: 'Admin Dashboard', href: '/admin', allowedRoles: ['admin'] },
];

// Mock an admin user.
const adminUser = mockUser({
  username: 'Alicia Keys',
  email: 'alicia.k@builder-platform.dev',
  imageUrl:
    'https://images.unsplash.com/photo-1659035260002-11d486d6e9f5?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwyfHxNb2Rlcm4lMjBidWlsZGVyJTIwYXBwJTIwdXNlciUyMGludGVyZmFjZXxlbnwxfDB8fGJsdWV8MTc1OTE2Njc1NXww&ixlib=rb-4.1.0',
  roles: ['admin', 'user'],
});

/**
 * Logged-in state for an admin user, showing the role-specific "Admin Dashboard" menu item.
 */
export const LoggedInAdminUserBar = () => {
  return (
    <DoronnahumTheme>
      <MockProvider>
        <HeaderSimulation height="400px">
          <UserBar mockUser={adminUser} menuItems={menuItemsWithAdmin} />
        </HeaderSimulation>
      </MockProvider>
    </DoronnahumTheme>
  );
};