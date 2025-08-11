import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './components/welcome/welcome.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { EmployeeDashboardComponent } from './components/employee-dashboard/employee-dashboard.component';
import { UpdateEmployeeComponent } from './components/update-employee/update-employee.component';
import { authGuard } from './auth.guard';

const routes: Routes = [
   {
    path:'', component: WelcomeComponent
   },
   {
    path:'login', component: LoginComponent
   },
   {
    path:'register', component: RegisterComponent
   },
   {
    path:'dashboard', component: EmployeeDashboardComponent, canActivate: [authGuard]
   },
  {
    path:'update/:id', component: UpdateEmployeeComponent, canActivate: [authGuard]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
