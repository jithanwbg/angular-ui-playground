import { Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavigationItem {
  label: string;
  path: string;
  icon: string;
}

interface NavigationGroup {
  label: string;
  items: NavigationItem[];
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  host: {
    '[class.sidebar--open]': 'isOpen()',
  },
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class SidebarComponent {
  readonly isOpen = input(false);
  readonly navigation = output<void>();

  readonly navigationGroups: NavigationGroup[] = [
    {
      label: 'Workspace',
      items: [
        { label: 'Dashboard', path: '/dashboard', icon: 'space_dashboard' },
        { label: 'Projects', path: '/projects', icon: 'folder_open' },
        { label: 'Project Creation', path: '/project-creation', icon: 'add_box' },
      ],
    },
    {
      label: 'Project lifecycle',
      items: [
        { label: 'Project Evaluation', path: '/project-evaluation', icon: 'fact_check' },
        { label: 'SME Review', path: '/sme-review', icon: 'groups' },
        { label: 'Additional Information', path: '/additional-information', icon: 'info' },
        { label: 'Loan Processing', path: '/loan-processing', icon: 'account_balance' },
        { label: 'Approvals', path: '/approvals', icon: 'approval' },
      ],
    },
    {
      label: 'Administration',
      items: [
        { label: 'Documents', path: '/documents', icon: 'description' },
        { label: 'Notifications', path: '/notifications', icon: 'notifications' },
        { label: 'User & Access Management', path: '/users', icon: 'manage_accounts' },
        { label: 'Reports & Analytics', path: '/reports', icon: 'bar_chart' },
        { label: 'Settings', path: '/settings', icon: 'settings' },
      ],
    },
  ];
}
