import { Routes } from '@angular/router';

export const APP_ROUTES: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./app/components/login/login.component').then(c => c.LoginComponent),
  },
  {
    path: 'app',
    loadComponent: () => import('./app/components/main-layout/main-layout.component').then(c => c.MainLayoutComponent),
    children: [
        {
            path: 'contract/:id',
            loadComponent: () => import('./app/components/chat/chat.component').then(c => c.ChatComponent)
        },
        {
            path: 'new-contract',
            loadComponent: () => import('./app/components/new-contract/new-contract.component').then(c => c.NewContractComponent)
        },
        {
            path: 'new-stefanini-manager',
            loadComponent: () => import('./app/components/new-stefanini-manager/new-stefanini-manager.component').then(c => c.NewStefaniniManagerComponent)
        },
        {
            path: 'new-client-manager',
            loadComponent: () => import('./app/components/new-client-manager/new-client-manager.component').then(c => c.NewClientManagerComponent)
        },
        { path: '', redirectTo: 'contract/contrato-abc-1', pathMatch: 'full' }
    ]
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];
