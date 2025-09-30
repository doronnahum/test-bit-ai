import { gql, useMutation, ApolloError } from '@apollo/client';
import { Report } from '@doronnahum/reports.entities.report';
import { GenerateSpecificationReportOptions } from './generate-specification-report-options-type.js';

const GENERATE_SPECIFICATION_REPORT_MUTATION = gql`
  mutation GenerateSpecificationReport($options: GenerateSpecificationReportOptionsInput!) {
    generateSpecificationReport(options: $options) {
      id
      name
      type
      createdAt
      updatedAt
      specificationItems
    }
  }
`;

/**
 * The return type for the useGenerateSpecificationReport hook.
 */
export type UseGenerateSpecificationReportResult = [
  (options: GenerateSpecificationReportOptions) => Promise<Report | undefined>,
  { loading: boolean; error?: ApolloError; data?: Report }
];

/**
 * A hook for generating a specification report.
 * @returns A tuple containing a function to generate the report and the mutation state.
 */
export function useGenerateSpecificationReport(): UseGenerateSpecificationReportResult {
  const [generateReportMutation, { data, loading, error }] = useMutation(GENERATE_SPECIFICATION_REPORT_MUTATION);

  /**
   * Executes the generate specification report mutation.
   * @param options - The options for the mutation, including specification item IDs.
   * @returns A promise that resolves to the generated Report instance.
   */
  const generateSpecificationReport = async (options: GenerateSpecificationReportOptions) => {
    try {
      const result = await generateReportMutation({
        variables: { options },
      });
      
      if (result.data?.generateSpecificationReport) {
        const { specificationItems, ...rest } = result.data.generateSpecificationReport;
        const plainReport = {
          ...rest,
          data: {
            sections: specificationItems ? [{ title: 'Specification Items', content: specificationItems }] : [],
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
  
  const report = data?.generateSpecificationReport ? Report.from({
      ...data.generateSpecificationReport,
      data: { sections: data.generateSpecificationReport.specificationItems ? [{ title: 'Specification Items', content: data.generateSpecificationReport.specificationItems }] : [] }
  }) : undefined;

  return [generateSpecificationReport, { data: report, loading, error }];
}