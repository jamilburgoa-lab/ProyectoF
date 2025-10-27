
import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login.component/login.component';
import { RegisterComponent } from './pages/register.component/register.component';
import { DashboardComponent } from './pages/dashboard.component/dashboard.component';
import { DashAgentComponent } from './admin/agent/dash-agent.component/dash-agent.component';
import { DasboardAgenteComponent } from './agente/dasboard-agente.component/dasboard-agente.component';
import { DashmiseventComponent } from './cliente/mis-eventos/dashmisevent.component/dashmisevent.component';
import { DasboardsalonComponent } from './agente/salones/dasboardsalon.component/dasboardsalon.component';
import { DashboardMessillasComponent } from './agente/mesas-sillas/dashboard-messillas.component/dashboard-messillas.component';
import { AsignarComponent } from './agente/mantel/asignar.component/asignar.component';
import { DashboardMantelComponent } from './agente/mantel/dashboard-mantel.component/dashboard-mantel.component';
import { DashboardboleComponent } from './agente/venta-boletos/dashboardbole.component/dashboardbole.component';
import { DashpubliComponent } from './agente/publicidad/dashpubli.component/dashpubli.component';
import { DashcontrolComponent } from './agente/control-asi/dashcontrol.component/dashcontrol.component';
import { DashdevoComponent } from './agente/devoluciones/dashdevo.component/dashdevo.component';
import { DashoboardEventComponent } from './agente/eventos/dashoboard-event.component/dashoboard-event.component';
import { DashUsuComponent } from './admin/usuarios/dash-usu.component/dash-usu.component';
import { DashmibolComponent } from './cliente/misboletos/dashmibol.component/dashmibol.component';
import { DashCodigoComponent } from './cliente/miscodigos/dash-codigo.component/dash-codigo.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'landing', component: LoginComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'dash-agent', component: DashAgentComponent },
  { path: 'dasboard-agente', component: DasboardAgenteComponent },
  { path: 'dashmisevent', component: DashmiseventComponent },
  { path: 'dasboardsalon', component: DasboardsalonComponent },
  { path: 'dashboard-messillas', component:DashboardMessillasComponent },
  { path: 'asignar', component:AsignarComponent },
  { path: 'dashboard-mantel', component:DashboardMantelComponent },
  { path: 'dashboardbole', component:DashboardboleComponent},
  { path: 'dashpubli', component:DashpubliComponent},
  { path: 'dashcontrol', component:DashcontrolComponent},
  { path: 'dashdevo', component:DashdevoComponent},
  { path: 'dashoboard-event', component:DashoboardEventComponent},
  { path: 'dash-usu', component:DashUsuComponent },
  { path: 'dashmibol', component:DashmibolComponent},
  { path: 'dash-codigo', component:DashCodigoComponent},

  
];
