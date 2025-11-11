import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LancamentoRoutingModule } from './lancamento-routing.module';
import { LancamentosFormComponent } from './lancamentos-form/lancamentos-form.component';
import { LancamentosListComponent } from './lancamentos-list/lancamentos-list.component';


@NgModule({
  declarations: [
    LancamentosFormComponent,
    LancamentosListComponent
  ],
  imports: [
    CommonModule,
    LancamentoRoutingModule
  ]
})
export class LancamentoModule { }
