import { gql, useMutation, ApolloError } from '@apollo/client';
import { Report } from '@doronnahum/reports.entities.report';
import { GenerateCostEstimateReportOptions } from './generate-cost-estimate-report-options-type.js';

const GENERATE_COST_ESTIMATE_REPORT_MUTATION = gql`
  mutation GenerateCostEstimateReport($options: GenerateCostEstimateReportOptionsInput!) {
    generateCostEstimateReport(options: $options) {
      id
      name
      type
      createdAt
      updatedAt
      costBreakdowns
    }
  }
`;

/**
 * The return type for the useGenerateCostEstimateReport hook.
 */
export type UseGenerateCostEstimateReportResult = [
  (options: GenerateCostEstimateReportOptions) => Promise<Report | undefined>,
  { loading: boolean; error?: ApolloError; data?: Report }
];

/**
 * A hook for generating a cost estimate report.
 * @returns A tuple containing a function to generate the report and the mutation state.
 */
export function useGenerateCostEstimateReport(): UseGenerateCostEstimateReportResult {
  const [generateReportMutation, { data, loading, error }] = useMutation(GENERATE_COST_ESTIMATE_REPORT_MUTATION);

  /**
   * Executes the generate cost estimate report mutation.
   * @param options - The options for the mutation, including the estimate ID.
   * @returns A promise that resolves to the generated Report instance.
   */
  const generateCostEstimateReport = async (options: GenerateCostEstimateReportOptions) => {
    try {
      const result = await generateReportMutation({
        variables: { options },
      });
      
      if (result.data?.generateCostEstimateReport) {
        const { costBreakdowns, ...rest } = result.data.generateCostEstimateReport;
        const plainReport = {
          ...rest,
          data: {
            sections: costBreakdowns ? [{ title: 'Cost Breakdown', content: costBreakdowns }] : [],
          },
        };
        return Report.from(plainReport);
      }
      return undefined;
    } catch (e) {
      // Error is captured by the hook's error state.
      return undefined;
    }
  };
  
  const report = data?.generateCostEstimateReport ? Report.from({
      ...data.generateCostEstimateReport,
      data: { sections: data.generateCostEstimateReport.costBreakdowns ? [{ title: 'Cost Breakdown', content: data.generateCostEstimateReport.costBreakdowns }] : [] }
  }) : undefined;

  return [generateCostEstimateReport, { data: report, loading, error }];
}