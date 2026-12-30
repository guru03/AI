import { CommonModule } from '@angular/common';
import {
  Component,
  signal,
  effect,
  afterNextRender
} from '@angular/core';

import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'ai-header-component',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  styleUrl: './header-component.css',
  templateUrl: './header-component.html',
})
export class HeaderComponent {

  isDark = signal<boolean>(false);

  constructor() {

    // Runs only in the browser
    afterNextRender(() => {

      const savedTheme = localStorage.getItem('theme');

      if (savedTheme === 'dark') {
        this.isDark.set(true);
      }

    });

    // React to theme changes
    effect(() => {

      // Prevent execution during SSR
      if (typeof window === 'undefined') {
        return;
      }

      const html = document.documentElement;

      if (this.isDark()) {
        html.classList.add('dark');
        html.classList.remove('light');
        localStorage.setItem('theme', 'dark');
      } else {
        html.classList.remove('dark');
        html.classList.add('light');
        localStorage.setItem('theme', 'light');
      }

    });
  }

  toggleTheme(): void {
    this.isDark.update(current => !current);
  }
}