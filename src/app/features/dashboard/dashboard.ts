import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LiftButtonComponent } from '@lift/formcontrols';
import { LiftCardComponent } from '@lift/ui';
import { finalize } from 'rxjs';
import { ProjectService } from '../../core/api/project.service';
import type { Project } from '../../core/models/project.model';
import { DashboardChartComponent } from './dashboard-chart/dashboard-chart';
import { createDashboardCharts, createDashboardMetrics } from './dashboard-data';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, LiftButtonComponent, LiftCardComponent, DashboardChartComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent implements OnInit {
  private readonly projectService = inject(ProjectService);
  readonly projects = signal<Project[]>([]);
  readonly isLoading = signal(true);
  readonly errorMessage = signal<string | null>(null);
  readonly metrics = computed(() => createDashboardMetrics(this.projects()));
  readonly panels = computed(() => createDashboardCharts(this.projects()));

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.projectService
      .getProjects()
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (projects) => this.projects.set(projects),
        error: () => {
          this.projects.set([]);
          this.errorMessage.set('Unable to load dashboard data. Check that the local API is running, then try again.');
        },
      });
  }
}
