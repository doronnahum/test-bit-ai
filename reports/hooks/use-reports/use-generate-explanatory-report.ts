import { gql, useMutation, ApolloError } from '@apollo/client';
import { Report } from '@doronnahum/reports.entities.report';
import { GenerateExplanatoryReportOptions } from './generate-explanatory-report-options-type.js';

const GENERATE_EXPLANATORY_REPORT_MUTATION = gql`
  mutation GenerateExplanatoryReport($options: GenerateExplanatoryReportOptionsInput!) {
    generateExplanatoryReport(options: $options) {
      id
      name
      type
      createdAt
      updatedAt
      content
    }
  }
`;

/**
 * The return type for the useGenerateExplanatoryReport hook.
 */
export type UseGenerateExplanatoryReportResult = [
  (options: GenerateExplanatoryReportOptions) => Promise<Report | undefined>,
  { loading: boolean; error?: ApolloError; data?: Report }
];

/**
 * A hook for generating an explanatory report.
 * @returns A tuple containing a function to generate the report and the mutation state.
 */
export function useGenerateExplanatoryReport(): UseGenerateExplanatoryReportResult {
  const [generateReportMutation, { data, loading, error }] = useMutation(GENERATE_EXPLANATORY_REPORT_MUTATION);

  /**
   * Executes the generate explanatory report mutation.
   * @param options - The options for the mutation, including the report content.
   * @returns A promise that resolves to the generated Report instance.
   */
  const generateExplanatoryReport = async (options: GenerateExplanatoryReportOptions) => {
    try {
      const result = await generateReportMutation({
        variables: { options },
      });
      
      if (result.data?.generateExplanatoryReport) {
        const { content, ...rest } = result.data.generateExplanatoryReport;
        const plainReport = {
          ...rest,
          data: {
            sections: content ? [{ title: 'Main Content', content: content }] : [],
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

  const report = data?.generateExplanatoryReport ? Report.from({
      ...data.generateExplanatoryReport,
      data: { sections: data.generateExplanatoryReport.content ? [{ title: 'Main Content', content: data.generateExplanatoryReport.content }] : [] }
  }) : undefined;

  return [generateExplanatoryReport, { data: report, loading, error }];
}