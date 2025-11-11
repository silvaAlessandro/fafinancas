import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', loadChildren: () => import(`./modulos/home/home.module`).then(m => m.HomeModule)},
  { path: 'lancamento', loadChildren: () => import(`./modulos/lancamento/lancamento.module`).then(m => m.LancamentoModule)}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
