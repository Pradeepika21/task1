import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Products } from './products/products';
import { SignUp } from './sign-up/sign-up';

export const routes: Routes = [
    { path:'login',component:Login },
    { path:'sign-up',component:SignUp},
    //lazy-loading for product
    //load only when /product is typed by user
    { 
        path:'products',
        loadChildren: () => import('./products/product.routes').then(m=>m.ProductRoutes),
        component:Products
    },
    { path:'',redirectTo:'login',pathMatch:'full'}
];
