export interface Project {
  id: string;
  projectName: string;
  country: string;
  sector: string;
  description: string;
  proposedLoanAmount: number;
  approvedLoanAmount: number;
  currency: string;
  status: string;
  currentStage: string;
  projectManager: string;
  submissionDate: string;
  lastUpdated: string;
}
