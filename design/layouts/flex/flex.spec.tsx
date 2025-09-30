import React from 'react';
import { render } from '@testing-library/react';
import { Flex } from './flex.js';

vi.mock('./flex.module.scss', () => ({
  default: {
    flex: 'mocked-flex-class',
  },
}));

describe('Flex Component', () => {
  it('should render children within a flex container', () => {
    const { container } = render(
      <Flex>
        <div>Child 1</div>
        <div>Child 2</div>
      </Flex>
    );
    const flexContainer = container.querySelector(`.mocked-flex-class`);
    expect(flexContainer).toBeInTheDocument();
    expect(flexContainer?.children.length).toBe(2);
  });

  it('should apply custom class names to the flex container', () => {
    const customClass = 'custom-flex-class';
    const { container } = render(<Flex className={customClass} />);
    const flexContainer = container.querySelector(`.mocked-flex-class.custom-flex-class`);
    expect(flexContainer).toBeInTheDocument();
  });

  it('should apply custom styles to the flex container', () => {
    const customStyle = { backgroundColor: 'red' };
    const { container } = render(<Flex style={customStyle} />);
    const flexContainer = container.querySelector(`.mocked-flex-class`) as HTMLElement;
    expect(flexContainer?.style.backgroundColor).toBe('red');
  });
});