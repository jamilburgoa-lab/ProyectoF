import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { LoginComponent } from '../login.component/login.component';
import { RegisterComponent } from '../register.component/register.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  
  imports: [
    CommonModule,
   
    FormsModule,
    LoginComponent,
    RegisterComponent
],
  templateUrl: './dashboard.component.html',
 styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  showLogin = false;
  showRegister = false;

  openModal(type: string) {
    if (type === 'login') {
      this.showLogin = true;
      this.showRegister = false;
    } else if (type === 'register') {
      this.showRegister = true;
      this.showLogin = false;
    }
  }

  closeModal() {
    this.showLogin = false;
    this.showRegister = false;
  }
}