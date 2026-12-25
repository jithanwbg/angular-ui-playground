import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { SidebarComponent } from './layout/sidebar/sidebar';

@Component({
  imports: [RouterLink, RouterOutlet, SidebarComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  readonly isSidebarOpen = signal(false);
  readonly isProfileMenuOpen = signal(false);

  toggleSidebar(): void {
    this.isSidebarOpen.update((isOpen) => !isOpen);
  }

  closeSidebar(): void {
    this.isSidebarOpen.set(false);
  }

  toggleProfileMenu(): void {
    this.isProfileMenuOpen.update((isOpen) => !isOpen);
  }

  closeProfileMenu(): void {
    this.isProfileMenuOpen.set(false);
  }
}
