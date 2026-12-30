import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'ai-theme-toggle-component',
  standalone: true,
  imports: [CommonModule, ThemeService],
  styleUrl: './theme-toggle-component.css',
  templateUrl: './theme-toggle-component.html',
})
export class ThemeToggleComponent {
  readonly themeService = inject(ThemeService);
}
