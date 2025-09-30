import React from 'react';
import { render, screen } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { Footer } from './footer.js';
import styles from './footer.module.scss';

describe('Footer', () => {
  it('should render the default copyright text', () => {
    const { container } = render(
      <DoronnahumTheme>
        <MockProvider>
          <Footer />
        </MockProvider>
      </DoronnahumTheme>
    );
    const copyrightElement = container.querySelector(`.${styles.copyright}`);
    expect(copyrightElement).toBeInTheDocument();
    expect(copyrightElement?.textContent).toContain(new Date().getFullYear().toString());
  });

  it('should render the provided copyright text', () => {
    const customCopyright = 'Custom Copyright Text';
    const { container } = render(
      <DoronnahumTheme>
        <MockProvider>
          <Footer copyrightText={customCopyright} />
        </MockProvider>
      </DoronnahumTheme>
    );
    const copyrightElement = container.querySelector(`.${styles.copyright}`);
    expect(copyrightElement).toBeInTheDocument();
    expect(copyrightElement?.textContent).toEqual(customCopyright);
  });

  it('should render the default link groups', () => {
    const { container } = render(
      <DoronnahumTheme>
        <MockProvider>
          <Footer />
        </MockProvider>
      </DoronnahumTheme>
    );
    const linkGroups = container.querySelectorAll(`.${styles.linkGroup}`);
    expect(linkGroups).toHaveLength(2);
  });
});