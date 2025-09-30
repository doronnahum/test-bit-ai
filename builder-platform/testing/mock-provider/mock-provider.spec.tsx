import React from 'react';
import { render, screen } from '@testing-library/react';
import { BasicMockProvider, MockProviderWithRouting, MockProviderWithoutRouting } from './mock-provider.composition.js';
import { MockProvider } from './mock-provider.js';
import { useIsMock } from './use-is-mock.js';

describe('MockProvider', () => {
  it('should render children within the MockProvider and context', () => {
    const { container } = render(<BasicMockProvider />);
    const content = container.querySelector('strong');
    expect(content).toHaveTextContent('Yes');
  });

  it('should enable routing when not explicitly disabled', () => {
    const { container } = render(<MockProviderWithRouting />);
    const homePage = container.querySelector('h3');
    expect(homePage).toHaveTextContent('Home Page');
  });

  it('should disable routing when noRouter is true', () => {
    const { container } = render(<MockProviderWithoutRouting />);
    const element = container.querySelector('p');
    expect(element).toHaveTextContent('This provider instance was created with `noRouter=true`, so routing is disabled.');
  });
});

describe('useIsMock', () => {
  it('should return true when inside MockProvider', () => {
    let isMockedValue: boolean | undefined;

    function MockComponent() {
      isMockedValue = useIsMock();
      return null;
    }

    render(
      <MockProvider>
        <MockComponent />
      </MockProvider>
    );

    expect(isMockedValue).toBe(true);
  });

  it('should return false when outside MockProvider', () => {
    let isMockedValue: boolean | undefined;

    function MockComponent() {
      isMockedValue = useIsMock();
      return null;
    }

    render(<MockComponent />);

    expect(isMockedValue).toBe(false);
  });
});