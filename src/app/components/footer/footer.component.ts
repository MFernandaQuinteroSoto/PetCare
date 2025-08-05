import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"

@Component({
  selector: "app-footer",
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="bg-gradient-to-r from-purple-800 to-pink-800 text-white py-12">
      <div class="container mx-auto px-4">
        <div class="grid md:grid-cols-3 gap-8">
          <div>
            <h3 class="text-xl font-bold mb-4 flex items-center">
              <span class="mr-2">🏥</span>
              Ubicación
            </h3>
            <p class="mb-2">📍 Calle 123 #45-67</p>
            <p class="mb-2">🏙️ Bogotá, Colombia</p>
            <p>📞 +57 (1) 234-5678</p>
          </div>

          <div>
            <h3 class="text-xl font-bold mb-4 flex items-center">
              <span class="mr-2">📞</span>
              Contacto
            </h3>
            <p class="mb-2">📧 info petcareonline.com</p>
            <p class="mb-2">🚨 Urgencias 24/7: +57 300 123 4567</p>
            <button
              (click)="openWhatsApp()"
              class="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-full transition-colors flex items-center space-x-2 mt-3">
              <span>💬</span>
              <span>WhatsApp</span>
            </button>
          </div>

          <div>
            <h3 class="text-xl font-bold mb-4 flex items-center">
              <span class="mr-2">🌐</span>
              Redes Sociales
            </h3>
            <div class="flex space-x-4">
              <a href="#" class="text-2xl hover:text-purple-300 transition-colors">📘</a>
              <a href="#" class="text-2xl hover:text-purple-300 transition-colors">📷</a>
              <a href="#" class="text-2xl hover:text-purple-300 transition-colors">🐦</a>
              <a href="#" class="text-2xl hover:text-purple-300 transition-colors">📺</a>
            </div>
            <p class="mt-4 text-sm opacity-80">
              Síguenos para consejos de cuidado de mascotas
            </p>
          </div>
        </div>

        <div class="border-t border-purple-600 mt-8 pt-8 text-center">
          <p>&copy; 2024 PetCare Online. Todos los derechos reservados.</p>
          <p class="text-sm opacity-80 mt-2">Con amor para nuestros amigos peludos 🐾</p>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  openWhatsApp() {
    window.open("https://wa.me/573001234567?text=Hola, necesito información sobre los servicios veterinarios", "_blank")
  }
}
