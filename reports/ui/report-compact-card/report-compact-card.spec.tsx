import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { createReport } from '@doronnahum/reports.entities.report';
import { ReportCompactCard } from './report-compact-card.js';
import styles from './report-compact-card.module.scss';

describe('ReportCompactCard', () => {
  const mockReport = createReport({
    id: 'report-1',
    name: 'אומדן ראשוני',
    data: {
      description: 'אומדן ראשוני עבור הפרויקט',
    },
  });

  it('renders the report name', () => {
    const { container } = render(
      <MemoryRouter>
        <ReportCompactCard report={mockReport} />
      </MemoryRouter>
    );

    const titleElement = container.querySelector(`.${styles.title}`);
    expect(titleElement).toHaveTextContent('אומדן ראשוני');
  });

  it('renders the report description', () => {
    const { container } = render(
      <MemoryRouter>
        <ReportCompactCard report={mockReport} />
      </MemoryRouter>
    );

    const descriptionElement = container.querySelector(`.${styles.description}`);
    expect(descriptionElement).toHaveTextContent('אומדן ראשוני עבור הפרויקט');
  });

  it('renders a link with the correct href', () => {
    render(
      <MemoryRouter>
        <ReportCompactCard report={mockReport} />
      </MemoryRouter>
    );

    const linkElement = screen.getByRole('link');
    expect(linkElement).toHaveAttribute('href', '/reports/report-1');
  });
});