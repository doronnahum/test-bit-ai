import React from 'react';
import type { ReactNode, CSSProperties } from 'react';
import classNames from 'classnames';
import { PanelCard } from '@doronnahum/builder-platform.ui.panel-card';
import { DashboardPanel } from './dashboard-panel-type.js';
import styles from './dashboard.module.scss';

// --- Icon Components for default panels ---
const EstimateIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="2" width="16" height="20" rx="2"></rect>
    <line x1="8" y1="6" x2="16" y2="6"></line>
    <line x1="12" y1="10" x2="12" y2="18"></line>
    <line x1="8" y1="14" x2="16" y2="14"></line>
  </svg>
);

const SpecificationIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
  </svg>
);

const AiAssistantIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
    <path d="m12 6-.22 .48a2.6 2.6 0 0 1-1.06 1.06L10.25 8l.47.22c.4.18.7.5.88.9l.22.48.22-.48a2.6 2.6 0 0 1 1.06-1.06L13.75 8l-.47-.22a2.6 2.6 0 0 1-.88-.9Z"></path>
  </svg>
);

const ReportIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="20" x2="12" y2="10"></line>
    <line x1="18" y1="20" x2="18" y2="4"></line>
    <line x1="6" y1="20" x2="6" y2="16"></line>
  </svg>
);


const ActionButton = ({ children }: { children: ReactNode }) => {
  const buttonStyle: React.CSSProperties = {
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

const DEFAULT_PANELS: DashboardPanel[] = [
  {
    name: 'quick-estimate',
    icon: <EstimateIcon />,
    title: 'Quick Estimate',
    description: 'Answer a few basic questions to get a preliminary cost estimate based on market-standard templates.',
    action: <ActionButton>Start Now</ActionButton>,
  },
  {
    name: 'detailed-spec',
    icon: <SpecificationIcon />,
    title: 'Detailed Specification',
    description: 'Build your full specification through a guided conversation, understanding the budget impact of each choice.',
    action: <ActionButton>Build Specification</ActionButton>,
  },
  {
    name: 'ai-assistant',
    icon: <AiAssistantIcon />,
    title: 'AI Assistant',
    description: 'At any stage, consult our AI assistant for additional information, pros, and cons of different decisions.',
    action: <ActionButton>Chat with Assistant</ActionButton>,
  },
  {
    name: 'reports',
    icon: <ReportIcon />,
    title: 'Generate Reports',
    description: 'Receive a full work specification, detailed cost estimate, and an explanations report. Share and print.',
    action: <ActionButton>View Sample Report</ActionButton>,
  },
];


export type DashboardProps = {
  /**
   * An optional title to display above the dashboard panels.
   */
  title?: string;
  /**
   * An array of panel objects to display.
   * If not provided, or if empty, a default set of placeholder panels will be rendered.
   */
  panels?: DashboardPanel[];
  /**
   * Custom CSS class to apply to the root element.
   */
  className?: string;
  /**
   * Inline styles to apply to the root element.
   */
  style?: CSSProperties;
};

/**
 * A dashboard component for the Builder platform's main page.
 * It displays a responsive grid of configurable panel cards, rendering placeholder panels if none are provided.
 */
export function Dashboard({ title, panels, className, style }: DashboardProps) {
  const panelsToRender = panels && panels.length > 0 ? panels : DEFAULT_PANELS;

  return (
    <section className={classNames(styles.dashboard, className)} style={style}>
      {title && <h2 className={styles.title}>{title}</h2>}
      <div className={styles.panelsGrid}>
        {panelsToRender.map((panel) => (
          <PanelCard
            key={panel.name}
            icon={panel.icon}
            title={panel.title}
            description={panel.description}
            action={panel.action}
          />
        ))}
      </div>
    </section>
  );
}