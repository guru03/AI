import { Routes } from "@angular/router";
import { SmartIntelligenceLayoutComponent } from "./smart-intelligence-layout-component/smart-intelligence-layout-component";
import { LangChainComponent } from "./lang-chain-component/lang-chain-component";
import { RagComponent } from "./rag-component/rag-component";


export const SMART_INTELLIGENCE_ROUTES: Routes = [
    {
        path: '',
        component: SmartIntelligenceLayoutComponent,
        children: [
            { path: '', pathMatch: 'full', redirectTo: 'smart-intelligence' },
            { path: 'langchain', component: LangChainComponent },
            { path: 'rag', component: RagComponent },
        ]
    },
];