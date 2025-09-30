import React from 'react';
import { render, screen } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { PanelCard } from './panel-card.js';
import styles from './panel-card.module.scss';

describe('PanelCard', () => {
  const title = 'Test Title';
  const description = 'Test Description';
  const actionText = 'Test Action';

  const MockIcon = () => <svg data-testid="test-icon" />;

  const renderComponent = (props = {}) => {
    return render(
      <MockProvider noRouter>
        <PanelCard
          title={title}
          description={description}
          icon={<MockIcon />}
          action={<button>{actionText}</button>}
          {...props}
        />
      </MockProvider>
    );
  };

  it('should render the PanelCard with title, description, icon and action', () => {
    const { container } = renderComponent();

    expect(screen.getByText(title)).toBeInTheDocument();
    expect(screen.getByText(description)).toBeInTheDocument();
    expect(screen.getByText(actionText)).toBeInTheDocument();
    expect(container.querySelector('[data-testid="test-icon"]')).toBeInTheDocument();
  });

  it('should apply the panelCard class to the main container', () => {
    const { container } = renderComponent();
    const panelCardElement = container.querySelector(`.${styles.panelCard}`);
    expect(panelCardElement).toBeInTheDocument();
  });

  it('should render without an icon if no icon is passed', () => {
    const { container } = render(
      <MockProvider noRouter>
        <PanelCard title={title} description={description} action={<button>{actionText}</button>} />
      </MockProvider>
    );
    const iconWrapper = container.querySelector(`.${styles.iconWrapper}`);
    expect(iconWrapper).toBeNull();
  });
});