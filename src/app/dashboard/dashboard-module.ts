// dashboard.module.ts

import { NgModule } from '@angular/core';
import { RegisterModule } from '../register/register-module'; // Importa la ruta correcta
import { DashboardComponent } from '../pages/dashboard.component/dashboard.component';
import { BrowserModule } from '@angular/platform-browser';

// ...

@NgModule({
  declarations: [
   
  ],
  imports: [
    // ... otros imports
    RegisterModule,
     BrowserModule, // ¡Paso CRÍTICO! Importa el módulo que lo exporta.
  ]
})
export class DashboardModule { }