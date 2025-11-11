import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuComponent } from './menu/menu.component';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [
    MenuComponent
  ],
  imports: [
    CommonModule, BrowserModule, BrowserAnimationsModule, HttpClientModule, RouterModule
  ],
  exports: [BrowserModule, BrowserAnimationsModule, HttpClientModule, MenuComponent]
})
export class CoreModule { }
