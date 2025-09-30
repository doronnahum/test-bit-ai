import React from 'react';
import { render, screen } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { NotFoundPage } from './not-found-page.js';
import styles from './not-found-page.module.scss';

describe('NotFoundPage', () => {
  it('renders the default title and message', () => {
    const { container } = render(
      <MockProvider>
        <NotFoundPage />
      </MockProvider>
    );
    const heading = container.querySelector(`.${styles.heading}`);
    const paragraph = container.querySelector(`.${styles.paragraph}`);
    expect(heading).toHaveTextContent('404 - הדף לא נמצא');
    expect(paragraph).toHaveTextContent('מצטערים, נראה שהגעתם לאתר בנייה נטוש. בואו נחזיר אתכם למסלול הנכון.');
  });

  it('renders the custom title and message', () => {
    const customTitle = 'אופס! נראה שהלכת לאיבוד';
    const customMessage = 'העמוד שחיפשת לא קיים או שהועבר למקום אחר. אולי כדאי לחזור לדף הבית ולנסות שוב.';
    const { container } = render(
      <MockProvider>
        <NotFoundPage title={customTitle} message={customMessage} />
      </MockProvider>
    );
    const heading = container.querySelector(`.${styles.heading}`);
    const paragraph = container.querySelector(`.${styles.paragraph}`);
    expect(heading).toHaveTextContent(customTitle);
    expect(paragraph).toHaveTextContent(customMessage);
  });

  it('renders the home link with custom text and href', () => {
    const customLinkText = 'חזרה לאזור האישי';
    const customLinkHref = '/dashboard';
    const { container } = render(
      <MockProvider>
        <NotFoundPage homeLinkText={customLinkText} homeLinkHref={customLinkHref} />
      </MockProvider>
    );
    const link = container.querySelector(`.${styles.homeLink}`);
    expect(link).toHaveTextContent(customLinkText);
    expect((link as HTMLAnchorElement).href).toContain(customLinkHref);
  });
});