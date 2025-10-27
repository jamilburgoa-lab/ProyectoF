import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router'; 

@Component({
  selector: 'app-login',
  standalone: true, 
  imports:[
    CommonModule,
    FormsModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  @Output() switchToRegister = new EventEmitter<void>();
  @Output() loginSuccess = new EventEmitter<void>();
  email = '';
  password = '';
  tipo = 'admin'; 

  constructor(private router: Router) { } 
  
  
  ngOnInit(): void {
  }

  loginUser() {
    console.log('Intentando iniciar sesión como:', this.tipo);
    
    
    const authenticationSuccessful = true; 

    if (authenticationSuccessful) {
     
      switch (this.tipo) {
        case 'admin':
          this.router.navigate(['/dash-agent']);
          console.log('Redirigiendo a Dashboard: Administrador');
          break;
        case 'cliente':
          this.router.navigate(['/dashmisevent']);
          console.log('Redirigiendo a Dashboard: Cliente');
          break;
        case 'proveedor':
         
          this.router.navigate(['/dasboard-agente']); 
          console.log('Redirigiendo a Dashboard: Agente (Proveedor)');
          break;
        default:
          console.warn('Tipo de usuario no reconocido. Redirigiendo a inicio.');
          this.router.navigate(['/inicio']);
          break;
      }
      
      this.loginSuccess.emit();
    } else {
      
      console.error('Autenticación fallida: Verifique sus credenciales.');
    }
  }

  goToRegister() {
    this.switchToRegister.emit();
    
  }
}