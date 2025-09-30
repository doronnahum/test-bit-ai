import { gql, useMutation, ApolloError } from '@apollo/client';
import { Report } from '@doronnahum/reports.entities.report';
import { UpdateReportOptions } from './update-report-options-type.js';

const UPDATE_REPORT_MUTATION = gql`
  mutation UpdateReport($options: UpdateReportOptionsInput!) {
    updateReport(options: $options) {
      id
      name
      type
      data
      createdAt
      updatedAt
    }
  }
`;

/**
 * The return type for the useUpdateReport hook.
 */
export type UseUpdateReportResult = [
  (options: UpdateReportOptions) => Promise<Report | undefined>,
  { loading: boolean; error?: ApolloError; data?: Report }
];

/**
 * A hook for updating an existing report.
 * @returns A tuple containing a function to update a report and the mutation state.
 */
export function useUpdateReport(): UseUpdateReportResult {
  const [updateReportMutation, { data, loading, error }] = useMutation(UPDATE_REPORT_MUTATION);

  /**
   * Executes the update report mutation.
   * @param options - The options for the mutation, including the report ID and fields to update.
   * @returns A promise that resolves to the updated Report instance.
   */
  const updateReport = async (options: UpdateReportOptions) => {
    try {
      const result = await updateReportMutation({
        variables: { options },
      });
      if (result.data?.updateReport) {
        return Report.from(result.data.updateReport);
      }
      return undefined;
    } catch (e) {
      // Error is captured by the hook's error state.
      return undefined;
    }
  };

  const report = data?.updateReport ? Report.from(data.updateReport) : undefined;

  return [updateReport, { data: report, loading, error }];
}