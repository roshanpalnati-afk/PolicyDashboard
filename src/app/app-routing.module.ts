import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { PolicyListComponent } from './features/policies/policy-list/policy-list.component';
import { PolicyFormComponent } from './features/policies/policy-form/policy-form.component';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [
  { path: '',          redirectTo: '/policies', pathMatch: 'full' },
  { path: 'login',     component: LoginComponent },
  { path: 'policies',  component: PolicyListComponent, canActivate: [AuthGuard] },
  { path: 'policies/new', component: PolicyFormComponent, canActivate: [AuthGuard] },
  { path: '**',        redirectTo: '/policies' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
