import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Products } from './products/products';
import { SignUp } from './sign-up/sign-up';

export const routes: Routes = [
    { path:'login',component:Login },
    { path:'products',component:Products},
    { path:'sign-up',component:SignUp}
];
