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
        path: 'Langchain',
        component: LangChainComponent
    },
    {
        path: 'rag',
        component: RagComponent
    },
    
];
