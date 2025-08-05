import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"

@Component({
  selector: "app-appointment",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-8">
      <div class="container mx-auto px-4">
        <div class="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl border-2 border-purple-200 p-8">
          <h1 class="text-3xl font-bold text-purple-800 mb-6 text-center">
            📅 Programar Cita
          </h1>
          <p class="text-center text-purple-600 mb-8">
            Para programar una cita, debes iniciar sesión como cliente
          </p>
          <div class="text-center">
            <a href="/login/client"
               class="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-colors inline-block">
              🚀 Iniciar Sesión
            </a>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AppointmentComponent {}
