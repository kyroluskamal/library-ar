import { ManageProductsComponent } from '../manage-products/manage-products.component';
import { ManageUsersComponent } from '../manage-users/manage-users.component';
import { DashboardLayoutComponent } from '../dashboard-layout/dashboard-layout.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from '../home/home.component';
import { NotFoundComponent } from '../not-found/not-found.component';
import { AdminDashComponent } from '../admin-dash/admin-dash.component';
import { LoginComponent } from '../login/login.component';
import { AccessDeniedComponent } from '../access-denied/access-denied.component';
import { AdminClassGuard } from '../guards/admin-class.guard';
import { LoginAsyncGuard } from '../guards/loginAsync.guard';
const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    component: HomeComponent,
  },
  {
    path: 'product',
    loadChildren: () =>
      import('../product/product.module').then((m) => m.ProductModule),
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'access-denied',
    component: AccessDeniedComponent,
  },
  {
    path: 'admindash',
    component: DashboardLayoutComponent,
    canActivate: [LoginAsyncGuard],
    title: 'Admin Dashboard',
    children: [
      {
        path: '',
        canActivate: [AdminClassGuard],
        children: [
          { path: '', component: AdminDashComponent },
          { path: 'products', component: ManageProductsComponent },
          { path: 'users', component: ManageUsersComponent },
        ],
      },
    ],
  },
  {
    path: '**',
    component: NotFoundComponent,
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      bindToComponentInputs: true,
      enableTracing: false,
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
