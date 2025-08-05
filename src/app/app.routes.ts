import type { Routes } from "@angular/router"
import { HomeComponent } from "./pages/home/home.component"
import { LoginComponent } from "./pages/login/login.component"
import { AdminDashboardComponent } from "./pages/admin-dashboard/admin-dashboard.component"
import { ClientDashboardComponent } from "./pages/client-dashboard/client-dashboard.component"
import { AppointmentComponent } from "./pages/appointment/appointment.component"

export const routes: Routes = [
  { path: "", component: HomeComponent },
  { path: "login/:role", component: LoginComponent },
  { path: "admin", component: AdminDashboardComponent },
  { path: "client", component: ClientDashboardComponent },
  { path: "appointment", component: AppointmentComponent },
  { path: "**", redirectTo: "" },
]
