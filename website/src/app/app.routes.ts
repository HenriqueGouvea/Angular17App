import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    { 
        path: '', 
        loadComponent: () => import('./products-grid/products-grid.component').then(m => m.ProductsGridComponent) 
    },
    { 
        path: 'auth/login', 
        loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent) 
    },
    { 
        path: 'admin', 
        canActivate: [authGuard],
        children: [
        { 
            path: '', 
            loadComponent: () => import('./admin/admin/admin.component').then(m => m.AdminComponent) 
        },
        { 
            path: 'products', 
            loadComponent: () => import('./admin/product-list/product-list.component').then(m => m.ProductListComponent) 
        }
        ]
    }
];
