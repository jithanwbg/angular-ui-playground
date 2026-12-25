import { Routes } from '@angular/router';
import { FeaturePlaceholderComponent } from './features/placeholder/feature-placeholder';

const workspaceRoutes: Routes = [
  { path: 'projects', component: FeaturePlaceholderComponent, data: { title: 'Projects' } },
  { path: 'project-creation', component: FeaturePlaceholderComponent, data: { title: 'Project Creation' } },
  { path: 'project-evaluation', component: FeaturePlaceholderComponent, data: { title: 'Project Evaluation' } },
  { path: 'sme-review', component: FeaturePlaceholderComponent, data: { title: 'SME Review' } },
  { path: 'additional-information', component: FeaturePlaceholderComponent, data: { title: 'Additional Information' } },
  { path: 'loan-processing', component: FeaturePlaceholderComponent, data: { title: 'Loan Processing' } },
  { path: 'approvals', component: FeaturePlaceholderComponent, data: { title: 'Approvals' } },
  { path: 'documents', component: FeaturePlaceholderComponent, data: { title: 'Documents' } },
  { path: 'notifications', component: FeaturePlaceholderComponent, data: { title: 'Notifications' } },
  { path: 'users', component: FeaturePlaceholderComponent, data: { title: 'User & Access Management' } },
  { path: 'reports', component: FeaturePlaceholderComponent, data: { title: 'Reports & Analytics' } },
  { path: 'settings', component: FeaturePlaceholderComponent, data: { title: 'Settings' } },
];

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard').then((module) => module.DashboardComponent),
  },
  ...workspaceRoutes,
  { path: '**', component: FeaturePlaceholderComponent, data: { title: 'Page not found' } },
];
