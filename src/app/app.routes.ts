import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { LangChainComponent } from './features/lang-chain-component/lang-chain-component';
import { RagComponent } from './features/rag-component/rag-component';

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
        path: 'langchain',
        component: LangChainComponent
    },
    {
        path: 'rag',
        component: RagComponent
    },
    {
        path: 'lvm',
        component: LangChainComponent
    },
    {
        path: 'rag',
        component: RagComponent
    },

    {
        path: 'smartintelligence',
        loadChildren: () =>
            import('./features/smart-intelligence/smart-intelligence.routes').then(m => m.SMART_INTELLIGENCE_ROUTES)
    },

];
