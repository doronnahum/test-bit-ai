/**
 * Defines the possible types for a report section.
 * - SPECIFICATION_LIST: A detailed list of work items with quantities.
 * - COST_ESTIMATE: A breakdown of estimated costs by category.
 * - EXPLANATORY_REPORT: A textual explanation of assumptions and decisions.
 */
export type ReportSectionType = 'SPECIFICATION_LIST' | 'COST_ESTIMATE' | 'EXPLANATORY_REPORT';