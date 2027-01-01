import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';

import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeToggleComponent } from '../theme-toggle-component/theme-toggle-component';

@Component({
  imports: [RouterLink, RouterLinkActive, CommonModule, ThemeToggleComponent],
  selector: 'ai-header-component',
  styleUrl: './header-component.css',
  templateUrl: './header-component.html',
})
export class HeaderComponent {
  mobileMenuOpen = signal(false);

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
