import React from 'react';
import { render } from '@testing-library/react';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { mockSpecifications } from '@doronnahum/specifications.entities.specification';
import { SpecificationList } from './specification-list.js';
import styles from './specification-list.module.scss';

describe('SpecificationList', () => {
  const specifications = mockSpecifications().slice(0, 2);

  it('should render a list of specifications', () => {
    const { container } = render(
      <MockProvider>
        <SpecificationList specifications={specifications} />
      </MockProvider>
    );

    const listItems = container.querySelectorAll('li');
    expect(listItems.length).toBe(specifications.length);
  });

  it('should render the specification title and description', () => {
    const { container } = render(
      <MockProvider>
        <SpecificationList specifications={specifications} />
      </MockProvider>
    );

    const title = container.querySelector(`.${styles.title}`);
    const description = container.querySelector(`.${styles.description}`);

    expect(title).toBeInTheDocument();
    expect(description).toBeInTheDocument();
  });

  it('should render a link for each specification', () => {
    const { container } = render(
      <MockProvider>
        <SpecificationList specifications={specifications} />
      </MockProvider>
    );

    const link = container.querySelector(`.${styles.linkItem}`);
    expect(link).toBeInTheDocument();
  });
});