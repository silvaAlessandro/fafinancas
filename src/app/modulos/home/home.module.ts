import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing.module';
import { HomeListComponent } from './home-list/home-list.component';

import { IMaskModule } from 'angular-imask';
import { CalendarModule } from 'primeng/calendar';
import { ChartModule } from 'primeng/chart';
import { SharedModule } from 'src/app/shared/shared.module';


@NgModule({
  declarations: [
    HomeListComponent
  ],
  imports: [
    CommonModule,
    HomeRoutingModule,
    SharedModule,
    CalendarModule,
    IMaskModule,
    ChartModule
  ]
})
export class HomeModule { }
