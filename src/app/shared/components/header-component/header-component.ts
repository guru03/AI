import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeToggleComponent } from '../theme-toggle-component/theme-toggle-component';

@Component({
  imports: [RouterLink, RouterLinkActive, CommonModule, ThemeToggleComponent],
  selector: 'ai-header-component',
  styleUrl: './header-component.css',
  templateUrl: './header-component.html',
})
export class HeaderComponent { }
