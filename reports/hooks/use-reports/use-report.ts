import { useQuery, gql, QueryResult } from '@apollo/client';
import { Report, PlainReport } from '@doronnahum/reports.entities.report';
import { GetReportOptions } from './get-report-options-type.js';

const GET_REPORT_QUERY = gql`
  query GetReport($options: GetReportOptionsInput!) {
    getReport(options: $options) {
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
 * Options for the useReport hook.
 */
export type UseReportOptions = {
  /**
   * Mock data to be used instead of fetching from the server.
   */
  mockData?: PlainReport;
};

/**
 * The return type of the useReport hook, extending Apollo's QueryResult
 * with a deserialized report instance.
 */
export type UseReportResult = Omit<QueryResult, 'data'> & {
  /**
   * The fetched and deserialized report instance.
   */
  report?: Report;
};

/**
 * A hook for fetching a single report by its ID.
 * @param queryOptions - The options for the query, including the report ID.
 * @param hookOptions - Hook-specific options, for providing mock data.
 * @returns An object containing the report instance, loading state, error, and other query utilities.
 */
export function useReport(queryOptions: GetReportOptions, hookOptions?: UseReportOptions): UseReportResult {
  const { data, loading, error, ...rest } = useQuery(GET_REPORT_QUERY, {
    variables: { options: queryOptions },
    skip: !!hookOptions?.mockData,
  });

  if (hookOptions?.mockData) {
    return {
      report: Report.from(hookOptions.mockData),
      loading: false,
      error: undefined,
      ...rest,
    };
  }

  const report = data?.getReport ? Report.from(data.getReport) : undefined;

  return { report, loading, error, ...rest };
}