import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { RouterModule } from "@angular/router"

@Component({
  selector: "app-header",
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="bg-white shadow-lg border-b-4 border-purple-200">
      <div class="container mx-auto px-4 py-4">
        <div class="flex justify-between items-center">
          <div class="flex items-center space-x-3">
            <div class="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
              <span class="text-white font-bold text-xl">🐾</span>
            </div>
            <div>
              <h1 class="text-2xl font-bold text-purple-800">PetCare Online</h1>
              <p class="text-sm text-purple-600">Cuidamos a tu mejor amigo</p>
            </div>
          </div>

          <div class="relative">
            <button
              (click)="toggleDropdown()"
              class="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg flex items-center space-x-2">
              <span>Iniciar Sesión</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>

            <div *ngIf="showDropdown" class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-purple-100 z-50">
              <a routerLink="/login/admin"
                 class="block px-4 py-3 text-purple-700 hover:bg-purple-50 rounded-t-lg transition-colors">
                👨‍⚕️ Administrador
              </a>
              <a routerLink="/login/client"
                 class="block px-4 py-3 text-purple-700 hover:bg-purple-50 rounded-b-lg transition-colors border-t border-purple-100">
                🐕 Cliente
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  showDropdown = false

  toggleDropdown() {
    this.showDropdown = !this.showDropdown
  }
}
