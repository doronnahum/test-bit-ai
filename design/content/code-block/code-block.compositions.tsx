import React from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { CodeBlock } from './code-block.js';

const CompositionWrapper = ({ children }: { children: React.ReactNode }) => (
  <div style={{ padding: '32px', maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '32px' }}>
    {children}
  </div>
);

export const BasicCodeBlock = () => {
  const jsCode = `
function calculateEstimate(squareMeters, finishLevel) {
  const rates = {
    economical: 6000,
    standard: 8000,
    quality: 11000,
    premium: 15000,
  };

  if (!rates[finishLevel]) {
    // Default to standard if level is unknown
    return squareMeters * rates.standard;
  }

  const costPerMeter = rates[finishLevel];
  return squareMeters * costPerMeter;
}

const totalCost = calculateEstimate(150, 'standard');
console.log(\`Estimated cost: \${totalCost.toLocaleString()} ₪\`);
  `;

  return (
    <DoronnahumTheme>
      <CompositionWrapper>
        <CodeBlock code={jsCode.trim()} language="javascript" />
      </CompositionWrapper>
    </DoronnahumTheme>
  );
};

export const JsonSpecification = () => {
  const jsonCode = `
{
  "projectType": "Private House",
  "area": {
    "value": 150,
    "unit": "sqm"
  },
  "finishLevel": "standard",
  "costEstimate": {
    "total": 1275000,
    "currency": "ILS",
    "perSqm": 8500
  },
  "breakdown": {
    "structure": "25%",
    "finishes": "40%",
    "systems": "20%",
    "development": "15%"
  }
}
  `;

  return (
    <DoronnahumTheme>
      <CompositionWrapper>
        <CodeBlock code={jsonCode.trim()} language="json" />
      </CompositionWrapper>
    </DoronnahumTheme>
  );
};

export const PlainTextCodeBlock = () => {
  const textContent = `
## Final Output Summary

1.  **Work Specification:**
    - Detailed list of work items.
    - Editable quantities and descriptions.

2.  **Cost Estimate:**
    - Updated total cost.
    - Breakdown by category (e.g., structure, finishing).

3.  **Explanation Report:**
    - Comprehensive report detailing assumptions.
    - Explanations behind each choice made.
  `;

  return (
    <DoronnahumTheme>
      <CompositionWrapper>
        <CodeBlock code={textContent.trim()} />
      </CompositionWrapper>
    </DoronnahumTheme>
  );
};