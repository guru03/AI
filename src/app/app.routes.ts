import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'dashboard',
        component: HomeComponent
    },
    {
        path: 'home',
        component: HomeComponent
    },
    
];
