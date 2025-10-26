import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ClienteFormComponent } from './pages/cliente-form/cliente-form.component';
import { ClienteListComponent } from './pages/cliente-list/cliente-list.component';

const routes: Routes = [
  { path: 'cliente', component: ClienteFormComponent },
  { path: '', redirectTo: '/cliente', pathMatch: 'full' },
  { path: 'clientes', component: ClienteListComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
