import { Routes } from '@angular/router';
import { HomeComponent } from './features/pages/home/home.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { authGuard } from './core/guards/auth.guard';
import { ProfileComponent } from './features/pages/profile/profile.component';

export const routes: Routes = [
  {
    path : "",
    component: HomeComponent
  },
  {
    path :"login",
    component : LoginComponent
  },
  {
    path : "register",
    component : RegisterComponent,
  },
  { path: 'profile',
    component: ProfileComponent,
    canActivate: [authGuard]
  },
];
