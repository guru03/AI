import { Injectable, signal, effect, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type ThemeMode = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {

  private readonly storageKey = 'ai-web-hack-theme';

  private readonly platformId = inject(PLATFORM_ID);

  private readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly theme = signal<ThemeMode>(this.getInitialTheme());

  constructor() {
    if (this.isBrowser) {
      effect(() => {
        const mode = this.theme();

        document.documentElement.classList.remove('light', 'dark');
        document.documentElement.classList.add(mode);

        localStorage.setItem(this.storageKey, mode);
      });
    }
  }

  toggleTheme(): void {
    this.theme.update(current =>
      current === 'light' ? 'dark' : 'light'
    );
  }

  isDark(): boolean {
    return this.theme() === 'dark';
  }

  private getInitialTheme(): ThemeMode {

    if (!this.isBrowser || typeof localStorage === 'undefined') {
      return 'light';
    }

    const saved = localStorage.getItem(this.storageKey);

    return saved === 'dark' ? 'dark' : 'light';
  }
}