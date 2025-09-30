import { useQuery, gql, QueryResult } from '@apollo/client';
import { Report, PlainReport } from '@doronnahum/reports.entities.report';
import { ListReportsOptions } from './list-reports-options-type.js';

const LIST_REPORTS_QUERY = gql`
  query ListReports($options: ListReportsOptionsInput) {
    listReports(options: $options) {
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
 * Options for the useReports hook.
 */
export type UseReportsOptions = {
  /**
   * Mock data to be used instead of fetching from the server.
   */
  mockData?: PlainReport[];
};

/**
 * The return type of the useReports hook, extending Apollo's QueryResult
 * with a deserialized array of report instances.
 */
export type UseReportsResult = Omit<QueryResult, 'data'> & {
  /**
   * The fetched and deserialized list of report instances.
   */
  reports?: Report[];
};

/**
 * A hook for fetching a list of reports.
 * @param queryOptions - The options for the query, for filtering and pagination.
 * @param hookOptions - Hook-specific options, for providing mock data.
 * @returns An object containing the list of reports, loading state, error, and other query utilities.
 */
export function useReports(queryOptions?: ListReportsOptions, hookOptions?: UseReportsOptions): UseReportsResult {
  const { data, loading, error, ...rest } = useQuery(LIST_REPORTS_QUERY, {
    variables: { options: queryOptions },
    skip: !!hookOptions?.mockData,
  });

  if (hookOptions?.mockData) {
    return {
      reports: hookOptions.mockData.map(Report.from),
      loading: false,
      error: undefined,
      ...rest,
    };
  }

  const reports = data?.listReports ? data.listReports.map(Report.from) : undefined;

  return { reports, loading, error, ...rest };
}