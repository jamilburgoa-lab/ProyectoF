import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

@Component({
  selector: 'app-register',
  imports:[
    CommonModule,
    
    FormsModule
  ],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  @Output() switchToLogin = new EventEmitter<void>();

  nombre = '';
  email = '';
  password = '';
  tipoCuenta = 'client';
  plan = 'basic';
  acepto = false;

  registerUser() {
    console.log('Registrando usuario:', this.nombre, this.email, this.tipoCuenta, this.plan);
  }

  goToLogin() {
    this.switchToLogin.emit();
  }
}