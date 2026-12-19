import { Routes } from '@angular/router';

/*Importar pages */

import { Home } from './home/home';
import { Login } from './login/login';
import { Sobre } from './sobre/sobre';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'login', component: Login },
    { path: 'sobre', component: Sobre },
    { path: '**', redirectTo: '' }
];
