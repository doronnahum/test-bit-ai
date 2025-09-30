import React, { type ReactNode, type CSSProperties } from 'react';
import { DoronnahumTheme } from '@doronnahum/design.doronnahum-theme';
import { MockProvider } from '@doronnahum/builder-platform.testing.mock-provider';
import { Dashboard } from './dashboard.js';
import type { DashboardPanel } from './dashboard-panel-type.js';

// Helper component for a consistent action button style in compositions
const ActionButton = ({ children }: { children: ReactNode }) => {
  const buttonStyle: CSSProperties = {
    width: '100%',
    padding: '12px',
    border: 'none',
    borderRadius: 'var(--borders-radius-medium)',
    backgroundColor: 'var(--colors-primary)',
    color: 'var(--colors-text-inverse)',
    fontFamily: 'var(--typography-font-family)',
    fontSize: 'var(--typography-sizes-body-default)',
    fontWeight: 'var(--typography-font-weight-semi-bold)',
    cursor: 'var(--interactions-cursor-pointer)',
    textAlign: 'center',
    transition: `background-color var(--interactions-transitions-duration-fast)`,
  };

  return <button style={buttonStyle} type="button">{children}</button>;
};

// Helper Icon Components
const BlueprintIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
    <path d="M2 17l10 5 10-5"></path>
    <path d="M2 12l10 5 10-5"></path>
  </svg>
);

const TimelineIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
);

const CustomImageDescription = ({ src, alt, text }: { src: string; alt: string; text: string }) => (
    <div>
        <img src={src} alt={alt} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: 'var(--borders-radius-medium)', marginBottom: 'var(--spacing-default)' }} />
        <p>{text}</p>
    </div>
);


const customPanels: DashboardPanel[] = [
  {
    name: 'blueprint-analysis',
    icon: <BlueprintIcon />,
    title: 'Blueprint Analysis',
    description: (
      <CustomImageDescription
        src="https://images.unsplash.com/photo-1721244653652-268631ec049a?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBwbGFubmluZyUyMGJsdWVwcmludCUyMGRpZ2l0YWx8ZW58MXwwfHxibHVlfDE3NTkxNjY3NTJ8MA&ixlib=rb-4.1.0"
        alt="Digital blueprint of six homes"
        text="Review the initial design for six properties, including facades, cross-sections, and floor plans."
      />
    ),
    action: <ActionButton>Analyze Blueprint</ActionButton>,
  },
  {
    name: 'villa-expansion',
    icon: <TimelineIcon />,
    title: 'Villa Expansion Project',
    description: (
      <CustomImageDescription
        src="https://images.unsplash.com/photo-1721244654394-36a7bc2da288?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHwyfHxjb25zdHJ1Y3Rpb24lMjBwbGFubmluZyUyMGJsdWVwcmludCUyMGRpZ2l0YWx8ZW58MXwwfHxibHVlfDE3NTkxNjY3NTJ8MA&ixlib=rb-4.1.0"
        alt="Cross-section blueprint for a villa"
        text="Examine the detailed plans for the renovation and expansion of the villa at Anna van den Vondelstraat 12."
      />
    ),
    action: <ActionButton>View Project</ActionButton>,
  },
  {
    name: 'ai-design-concepts',
    icon: <BlueprintIcon />,
    title: 'AI-Generated Concepts',
    description: (
      <CustomImageDescription
        src="https://images.unsplash.com/photo-1581092335331-5e00ac65e934?ixid=M3w3MDc2NDF8MHwxfHNlYXJjaHw0fHxjb25zdHJ1Y3Rpb24lMjBwbGFubmluZyUyMGJsdWVwcmludCUyMGRpZ2l0YWx8ZW58MXwwfHxibHVlfDE3NTkxNjY3NTJ8MA&ixlib=rb-4.1.0"
        alt="Agricultural robot designs on paper"
        text="Explore innovative designs for agricultural robots and automated systems to inspire your next project."
      />
    ),
    action: <ActionButton>Explore Concepts</ActionButton>,
  },
];


export const BasicDashboard = () => (
  <DoronnahumTheme>
    <MockProvider>
      <Dashboard />
    </MockProvider>
  </DoronnahumTheme>
);

export const DashboardWithTitle = () => (
  <DoronnahumTheme>
    <MockProvider>
      <Dashboard title="Builder Platform Control Center" />
    </MockProvider>
  </DoronnahumTheme>
);

export const CustomPanelsDashboard = () => (
  <DoronnahumTheme>
    <MockProvider>
      <Dashboard title="My Projects" panels={customPanels} />
    </MockProvider>
  </DoronnahumTheme>
);

export const SinglePanelDashboard = () => (
  <DoronnahumTheme>
    <MockProvider>
      <Dashboard title="Focus: Blueprint Analysis" panels={[customPanels[0]]} />
    </MockProvider>
  </DoronnahumTheme>
);