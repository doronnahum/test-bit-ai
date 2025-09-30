import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import classNames from 'classnames';
import { Button } from '@doronnahum/design.actions.button';
import { useGenerateCostEstimateReport } from '@doronnahum/reports.hooks.use-reports';
import { DocumentReport } from '@doronnahum/reports.icons.document-report';

import type { GenerateReportActionProps } from './generate-report-action-props-type.js';
import type { Report } from './report-type.js';
import styles from './generate-report-action.module.scss';

/**
 * A button component that triggers the generation of a cost estimate report from an estimate.
 * It handles the loading state and navigates to the new report page upon successful creation.
 * This component is designed to be used as an action within an estimate's context.
 */
export function GenerateReportAction({
  estimateId,
  onReportGenerated,
  onError,
  className,
  style,
  label = 'Generate Report',
}: GenerateReportActionProps) {
  const navigate = useNavigate();
  
  const [generateReport, { loading, error, data: newReport }] = useGenerateCostEstimateReport();

  const handleClick = async () => {
    if (loading) return;
    try {
      await generateReport({ estimateId });
    } catch (err) {
      if (err instanceof Error && onError) {
        onError(err);
      }
    }
  };
  
  useEffect(() => {
    if (newReport) {
      const report = newReport as Report;
      if (onReportGenerated) {
        onReportGenerated(report);
      }
      navigate(`/reports/${report.id}`);
    }
  }, [newReport, navigate, onReportGenerated]);

  useEffect(() => {
    if (error && onError) {
      onError(error);
    }
  }, [error, onError]);

  return (
    <Button
      appearance="primary"
      onClick={handleClick}
      disabled={loading}
      className={classNames(styles.generateReportAction, className)}
      style={style}
    >
      <span className={styles.buttonContent}>
        <DocumentReport className={styles.icon} />
        <span>{loading ? 'Generating...' : label}</span>
      </span>
    </Button>
  );
}