import { Routes } from '@angular/router';
import { Login } from './login/login';
import { SigninComponent } from './signin/signin';
import { About } from './about/about';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'signin', component: SigninComponent },
  { path: 'about', component: About },
];
