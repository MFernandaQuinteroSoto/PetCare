import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { ActivatedRoute, Router } from "@angular/router"

@Component({
  selector: "app-login",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen flex items-center justify-center py-12 px-4">
      <div class="max-w-md w-full">
        <div class="bg-white rounded-2xl shadow-2xl border-2 border-purple-200 p-8">
          <div class="text-center mb-8">
            <div class="text-6xl mb-4">
              {{role === 'admin' ? '👨‍⚕️' : '🐕'}}
            </div>
            <h2 class="text-3xl font-bold text-purple-800">
              Iniciar Sesión
            </h2>
            <p class="text-purple-600 mt-2">
              {{role === 'admin' ? 'Panel de Administración' : 'Portal del Cliente'}}
            </p>
          </div>

          <form (ngSubmit)="onSubmit()" class="space-y-6">
            <div>
              <label class="block text-purple-700 font-semibold mb-2">
                📧 Correo Electrónico
              </label>
              <input
                type="email"
                [(ngModel)]="email"
                name="email"
                required
                class="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                placeholder="tu@email.com">
            </div>

            <div>
              <label class="block text-purple-700 font-semibold mb-2">
                🔒 Contraseña
              </label>
              <input
                type="password"
                [(ngModel)]="password"
                name="password"
                required
                class="w-full px-4 py-3 border-2 border-purple-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
                placeholder="••••••••">
            </div>

            <button
              type="submit"
              class="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 font-semibold text-lg shadow-lg">
              🚀 Ingresar
            </button>
          </form>

          <div class="mt-6 text-center">
            <p class="text-purple-600">
              ¿Olvidaste tu contraseña?
              <a href="#" class="text-purple-800 font-semibold hover:underline">
                Recuperar
              </a>
            </p>
          </div>

          <div class="mt-8 p-4 bg-purple-50 rounded-lg">
            <p class="text-sm text-purple-700 text-center">
              <strong>Demo:</strong><br>
              {{role === 'admin' ? 'admin@petcare.com / admin123' : 'cliente@email.com / cliente123'}}
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class LoginComponent implements OnInit {
  role = ""
  email = ""
  password = ""

  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit() {
    this.role = this.route.snapshot.params["role"]
  }

  onSubmit() {
    // Simulación de autenticación
    if (this.role === "admin" && this.email === "admin@petcare.com" && this.password === "admin123") {
      this.router.navigate(["/admin"])
    } else if (this.role === "client" && this.email === "cliente@email.com" && this.password === "cliente123") {
      this.router.navigate(["/client"])
    } else {
      alert("Credenciales incorrectas. Usa las credenciales de demo.")
    }
  }
}
