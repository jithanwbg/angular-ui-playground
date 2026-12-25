import { Project } from '../../core/models/project.model';
import { createDashboardCharts, createDashboardMetrics } from './dashboard-data';

describe('dashboard data', () => {
  const projects: Project[] = [
    project('IBRD-001', 'India', 'Water Supply', 250000000, 'Under Evaluation', '2026-11-10'),
    project('IBRD-002', 'India', 'Transport', 450000000, 'Approved', '2026-10-15'),
    project('IBRD-003', 'Bangladesh', 'Agriculture', 180000000, 'Pending SME Review', '2026-11-20'),
    project('IBRD-004', 'Indonesia', 'Energy', 320000000, 'Pending Approval', '2026-09-25'),
    project('IBRD-005', 'Nepal', 'Health', 150000000, 'Additional Information Required', '2026-11-05'),
  ];

  it('derives portfolio KPIs and proposed financing from project records', () => {
    const metrics = createDashboardMetrics(projects);

    expect(metrics.map(({ value }) => value)).toEqual([
      '5',
      '1',
      '1',
      '1',
      '1',
      'USD 1.35B',
    ]);
  });

  it('groups project and loan chart series from project records', () => {
    const charts = createDashboardCharts(projects);

    expect(charts[0].config.data.labels).toEqual([
      'Additional Information Required',
      'Approved',
      'Pending Approval',
      'Pending SME Review',
      'Under Evaluation',
    ]);
    expect(charts[1].config.data.labels).toEqual(['Bangladesh', 'India', 'Indonesia', 'Nepal']);
    expect(charts[3].config.data.labels).toEqual(['Sep 2026', 'Oct 2026', 'Nov 2026']);
    expect(charts[3].config.data.datasets[0].data).toEqual([1, 1, 3]);
  });
});

function project(
  id: string,
  country: string,
  sector: string,
  proposedLoanAmount: number,
  status: string,
  submissionDate: string,
): Project {
  return {
    id,
    projectName: id,
    country,
    sector,
    description: '',
    proposedLoanAmount,
    approvedLoanAmount: 0,
    currency: 'USD',
    status,
    currentStage: '',
    projectManager: '',
    submissionDate,
    lastUpdated: submissionDate,
  };
}
