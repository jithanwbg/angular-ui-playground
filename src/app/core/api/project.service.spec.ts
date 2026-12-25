import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProjectService } from './project.service';
import { Project } from '../models/project.model';

describe('ProjectService', () => {
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTesting.verify());

  it('loads project records from the local API', () => {
    const project: Project = {
      id: 'IBRD-2026-001',
      projectName: 'Rural Water Supply',
      country: 'India',
      sector: 'Water Supply',
      description: 'Improving rural drinking water.',
      proposedLoanAmount: 250000000,
      approvedLoanAmount: 0,
      currency: 'USD',
      status: 'Under Evaluation',
      currentStage: 'Project Evaluation',
      projectManager: 'John Smith',
      submissionDate: '2026-11-10',
      lastUpdated: '2026-12-05',
    };
    let response: Project[] | undefined;

    TestBed.inject(ProjectService).getProjects().subscribe((projects) => (response = projects));

    const request = httpTesting.expectOne('http://localhost:3000/projects');
    expect(request.request.method).toBe('GET');
    request.flush([project]);
    expect(response).toEqual([project]);
  });
});
