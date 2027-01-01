import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { PageDesignComponent } from './page-design-component/page-design-component';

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

    {
        path: 'smartintelligence',
        loadChildren: () =>
            import('./features/smart-intelligence/smart-intelligence.routes').then(m => m.SMART_INTELLIGENCE_ROUTES)
    },

    {
        path: 'design',
        component: PageDesignComponent
    },

];
