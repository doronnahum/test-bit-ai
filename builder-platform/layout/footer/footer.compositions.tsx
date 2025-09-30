import React from 'react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { Logo } from '@doronnahum/design.content.logo';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import type { FooterLinkGroupType } from './footer-link-group-type.js';
import { Footer } from './footer.js';
import type { SocialLinkType } from './social-link-type.js';

export const BasicFooter = () => (
  <DoronnahumTheme>
    <MockProvider>
      <div style={{ paddingTop: 'var(--spacing-x4)' }}>
        <Footer />
      </div>
    </MockProvider>
  </DoronnahumTheme>
);

const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.223.085a4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.772 13.019H3.565V9h3.544v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.732 0 1.325-.593 1.325-1.325V1.325C24 .593 23.407 0 22.675 0z" />
  </svg>
);

const customLinkGroups: FooterLinkGroupType[] = [
  {
    title: 'Product',
    links: [
      { label: 'Budget Planner', href: '/planner' },
      { label: 'AI Consultant', href: '/ai-consultant' },
      { label: 'Cost Estimation', href: '/estimation' },
      { label: 'Project Dashboard', href: '/dashboard' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Help Center', href: '/help' },
      { label: 'Glossary', href: '/glossary' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
  },
];

const customSocialLinks: SocialLinkType[] = [
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    icon: <FacebookIcon />,
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: <LinkedInIcon />,
  },
  {
    name: 'Twitter',
    href: 'https://twitter.com',
    icon: <TwitterIcon />,
  },
];

export const ComprehensiveFooter = () => (
  <DoronnahumTheme>
    <MockProvider>
      <div style={{ paddingTop: 'var(--spacing-x4)' }}>
        <Footer
          logo={
            <Logo
              name="Builder Pro"
              slogan="Precision in Every Plan"
              src="https://images.unsplash.com/photo-1579700511161-2a80210e7eb0?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGFyY2hpdGVjdHVyYWwlMjBsaW5lc3xlbnwxfDB8fGJsdWV8MTc1OTE2Njc1MXww&ixlib=rb-4.1.0"
            />
          }
          linkGroups={customLinkGroups}
          socialLinks={customSocialLinks}
          copyrightText="Copyright © 2024 Builder Pro, Inc. All rights reserved."
        />
      </div>
    </MockProvider>
  </DoronnahumTheme>
);