import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: '', pathMatch: 'full' },
    {
        path: '',
        loadComponent: () => import('./core/layout/layout.component').then((c) => c.LayoutComponent),
        children: [
            {
                path: '',
                loadComponent: () => import('./pages/playground/playground.component').then((c) => c.PlaygroundComponent),
            },
        ],
    },
];
