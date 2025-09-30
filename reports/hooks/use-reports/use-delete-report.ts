import { gql, useMutation, ApolloError } from '@apollo/client';
import { DeleteReportOptions } from './delete-report-options-type.js';

const DELETE_REPORT_MUTATION = gql`
  mutation DeleteReport($options: DeleteReportOptionsInput!) {
    deleteReport(options: $options)
  }
`;

/**
 * The return type for the useDeleteReport hook.
 */
export type UseDeleteReportResult = [
  (options: DeleteReportOptions) => Promise<boolean | undefined>,
  { loading: boolean; error?: ApolloError }
];

/**
 * A hook for deleting a report.
 * @returns A tuple containing a function to delete a report and the mutation state.
 */
export function useDeleteReport(): UseDeleteReportResult {
  const [deleteReportMutation, { loading, error }] = useMutation(DELETE_REPORT_MUTATION);

  /**
   * Executes the delete report mutation.
   * @param options - The options for the delete mutation, including the report ID.
   * @returns A promise that resolves to true if the deletion was successful.
   */
  const deleteReport = async (options: DeleteReportOptions) => {
    try {
      const result = await deleteReportMutation({
        variables: { options },
      });
      return result.data?.deleteReport;
    } catch (e) {
      // The error is already captured by the useMutation hook's error state.
      return undefined;
    }
  };

  return [deleteReport, { loading, error }];
}