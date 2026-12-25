import type { ChartConfiguration } from 'chart.js';
import type { Project } from '../../core/models/project.model';

export interface DashboardMetric {
  label: string;
  value: string;
  icon: string;
  detail: string;
}

export interface DashboardChartPanel {
  title: string;
  description: string;
  icon: string;
  hasData: boolean;
  config: ChartConfiguration;
}

const chartColors = ['#1d5e91', '#4b83a8', '#79a6c2', '#a8c4d6', '#d2e1eb', '#12355b'];

export function createDashboardMetrics(projects: Project[]): DashboardMetric[] {
  const statuses = projects.map((project) => project.status.trim().toLowerCase());
  const currencies = new Set(projects.map((project) => project.currency.trim().toUpperCase()));
  const proposedAmount = projects.reduce((total, project) => total + project.proposedLoanAmount, 0);
  const currency = currencies.size === 1 ? [...currencies][0] : null;
  const amount = currency
    ? `${currency} ${new Intl.NumberFormat('en-US', {
        notation: 'compact',
        maximumFractionDigits: 2,
      }).format(proposedAmount)}`
    : projects.length > 0
      ? 'Multiple currencies'
      : '—';

  return [
    {
      label: 'Total Projects',
      value: projects.length.toLocaleString('en-US'),
      icon: 'folder_copy',
      detail: 'Across all project stages',
    },
    {
      label: 'Under Evaluation',
      value: countMatching(statuses, (status) => status.includes('under evaluation')),
      icon: 'manage_search',
      detail: 'Projects in feasibility review',
    },
    {
      label: 'Pending SME Reviews',
      value: countMatching(
        statuses,
        (status) => status.includes('sme') && status.includes('review') && !status.includes('complete'),
      ),
      icon: 'groups',
      detail: 'Awaiting subject matter review',
    },
    {
      label: 'Pending Approvals',
      value: countMatching(statuses, (status) => status.includes('approval') && status.includes('pending')),
      icon: 'approval',
      detail: 'Awaiting an approval decision',
    },
    {
      label: 'Approved Projects',
      value: countMatching(statuses, (status) => status === 'approved'),
      icon: 'task_alt',
      detail: 'Approved for further processing',
    },
    {
      label: 'Proposed Loan Amount',
      value: amount,
      icon: 'account_balance',
      detail: currency ? `Total proposed in ${currency}` : 'Portfolio proposed financing',
    },
  ];
}

export function createDashboardCharts(projects: Project[]): DashboardChartPanel[] {
  const statuses = aggregate(projects, (project) => project.status || 'Unspecified');
  const countries = aggregate(projects, (project) => project.country || 'Unspecified');
  const currencies = new Set(projects.map((project) => project.currency.trim().toUpperCase()));
  const sectors = aggregate(
    projects,
    (project) => {
      const sector = project.sector.trim() || 'Unspecified';
      const currency = project.currency.trim().toUpperCase();
      return currencies.size > 1 ? `${sector} (${currency})` : sector;
    },
    (project) => project.proposedLoanAmount,
  );
  const months = aggregateMonths(projects);
  const sectorDescription =
    currencies.size === 1
      ? `Proposed financing (${[...currencies][0]}) by development sector, in millions`
      : 'Proposed financing by sector and currency';

  return [
    {
      title: 'Projects by Status',
      description: 'Project pipeline distribution',
      icon: 'donut_small',
      hasData: statuses.labels.length > 0,
      config: {
        type: 'doughnut',
        data: {
          labels: statuses.labels,
          datasets: [
            {
              data: statuses.values,
              backgroundColor: chartColors,
              borderWidth: 0,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
            },
          },
        },
      },
    },
    {
      title: 'Projects by Country',
      description: 'Portfolio across participating countries',
      icon: 'public',
      hasData: countries.labels.length > 0,
      config: {
        type: 'bar',
        data: {
          labels: countries.labels,
          datasets: [
            {
              label: 'Projects',
              data: countries.values,
              backgroundColor: chartColors[0],
              borderRadius: 3,
            },
          ],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false,
            },
          },
          scales: {
            x: {
              beginAtZero: true,
              ticks: {
                precision: 0,
              },
            },
          },
        },
      },
    },
    {
      title: 'Loan Amount by Sector',
      description: sectorDescription,
      icon: 'bar_chart',
      hasData: sectors.labels.length > 0,
      config: {
        type: 'bar',
        data: {
          labels: sectors.labels,
          datasets: [
            {
              label: 'Proposed loan amount',
              data: sectors.values,
              backgroundColor: chartColors[1],
              borderRadius: 3,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false,
            },
            tooltip: {
              callbacks: {
                label: (context) => `${context.dataset.label}: ${context.formattedValue}`,
              },
            },
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                callback: (value) => `${Number(value) / 1_000_000}M`,
              },
            },
          },
        },
      },
    },
    {
      title: 'Monthly Project Submissions',
      description: 'Submission activity over time',
      icon: 'show_chart',
      hasData: months.labels.length > 0,
      config: {
        type: 'line',
        data: {
          labels: months.labels,
          datasets: [
            {
              label: 'Projects submitted',
              data: months.values,
              borderColor: chartColors[0],
              backgroundColor: 'rgb(29 94 145 / 12%)',
              fill: true,
              tension: 0.25,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false,
            },
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                precision: 0,
              },
            },
          },
        },
      },
    },
  ];
}

function countMatching(values: string[], matches: (value: string) => boolean): string {
  return values.filter(matches).length.toLocaleString('en-US');
}

function aggregate(
  projects: Project[],
  getLabel: (project: Project) => string,
  getValue: (project: Project) => number = () => 1,
): { labels: string[]; values: number[] } {
  const totals = new Map<string, number>();

  for (const project of projects) {
    const label = getLabel(project);
    totals.set(label, (totals.get(label) ?? 0) + getValue(project));
  }

  const entries = [...totals.entries()].sort(([left], [right]) => left.localeCompare(right));
  return {
    labels: entries.map(([label]) => label),
    values: entries.map(([, value]) => value),
  };
}

function aggregateMonths(projects: Project[]): { labels: string[]; values: number[] } {
  const totals = new Map<string, number>();

  for (const project of projects) {
    const date = project.submissionDate;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(`${date}T00:00:00Z`))) {
      continue;
    }

    const month = date.slice(0, 7);
    totals.set(month, (totals.get(month) ?? 0) + 1);
  }

  const entries = [...totals.entries()].sort(([left], [right]) => left.localeCompare(right));
  return {
    labels: entries.map(([month]) => {
      const [year, monthNumber] = month.split('-').map(Number);
      return new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(
        new Date(Date.UTC(year, monthNumber - 1, 1)),
      );
    }),
    values: entries.map(([, value]) => value),
  };
}
