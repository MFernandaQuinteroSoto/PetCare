import { Component, type OnInit } from "@angular/core"
import { CommonModule } from "@angular/common"

interface Service {
  name: string
  description: string
  price: string
  icon: string
  image: string
}

@Component({
  selector: "app-home",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen">
      <!-- Banner Principal -->
      <section class="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500 py-20">
        <div class="container mx-auto px-4 text-center">
          <div class="max-w-4xl mx-auto">
            <h1 class="text-5xl font-bold text-white mb-6">
              🐾 Bienvenidos a PetCare Online 🐾
            </h1>
            <p class="text-xl text-white mb-8 opacity-90">
              El mejor cuidado veterinario para tu mascota, con tecnología de vanguardia y amor incondicional
            </p>
            <div class="bg-white/20 backdrop-blur-sm rounded-lg p-6 mb-8">
              <p class="text-white text-lg">
                ⚠️ Para ver horarios y programar citas, debes iniciar sesión
              </p>
            </div>
            <div class="flex justify-center space-x-8 text-white">
              <div class="text-center">
                <div class="text-4xl mb-2">🏥</div>
                <p>Clínica Moderna</p>
              </div>
              <div class="text-center">
                <div class="text-4xl mb-2">👨‍⚕️</div>
                <p>Veterinarios Expertos</p>
              </div>
              <div class="text-center">
                <div class="text-4xl mb-2">🚨</div>
                <p>Urgencias 24/7</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Carousel de Servicios -->
      <section class="py-16 bg-white">
        <div class="container mx-auto px-4">
          <h2 class="text-4xl font-bold text-center text-purple-800 mb-12">
            🌟 Nuestros Servicios 🌟
          </h2>

          <div class="relative overflow-hidden">
            <div class="flex transition-transform duration-500 ease-in-out"
                 [style.transform]="'translateX(-' + (currentSlide * 100) + '%)'">
              <div *ngFor="let service of services"
                   class="w-full flex-shrink-0 px-4">
                <div class="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-8 shadow-xl border-2 border-purple-200 max-w-2xl mx-auto">
                  <div class="text-center">
                    <div class="text-6xl mb-4">{{service.icon}}</div>
                    <h3 class="text-2xl font-bold text-purple-800 mb-4">{{service.name}}</h3>
                    <p class="text-purple-600 mb-6 text-lg">{{service.description}}</p>
                    <div class="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full inline-block text-xl font-bold">
                      💰 {{service.price}}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Controles del Carousel -->
            <button (click)="prevSlide()"
                    class="absolute left-4 top-1/2 transform -translate-y-1/2 bg-purple-500 hover:bg-purple-600 text-white p-3 rounded-full shadow-lg transition-colors">
              ←
            </button>
            <button (click)="nextSlide()"
                    class="absolute right-4 top-1/2 transform -translate-y-1/2 bg-purple-500 hover:bg-purple-600 text-white p-3 rounded-full shadow-lg transition-colors">
              →
            </button>
          </div>

          <!-- Indicadores -->
          <div class="flex justify-center mt-8 space-x-2">
            <button *ngFor="let service of services; let i = index"
                    (click)="goToSlide(i)"
                    [class]="'w-3 h-3 rounded-full transition-colors ' + (i === currentSlide ? 'bg-purple-500' : 'bg-purple-200')">
            </button>
          </div>
        </div>
      </section>

      <!-- Misión y Visión -->
      <section class="py-16 bg-gradient-to-r from-purple-50 to-pink-50">
        <div class="container mx-auto px-4">
          <div class="grid md:grid-cols-2 gap-12">
            <div class="bg-white rounded-2xl p-8 shadow-xl border-2 border-purple-200">
              <h3 class="text-3xl font-bold text-purple-800 mb-6 flex items-center">
                <span class="mr-3">🎯</span>
                Nuestra Misión
              </h3>
              <p class="text-purple-600 text-lg leading-relaxed">
                Brindar atención veterinaria de excelencia con tecnología avanzada,
                tratando a cada mascota con el amor y cuidado que merecen. Nos comprometemos
                a ser el puente entre la salud de tu mascota y tu tranquilidad como dueño responsable.
              </p>
              <div class="mt-6 flex space-x-4 text-4xl">
                <span>🐕</span>
                <span>🐱</span>
                <span>🐰</span>
                <span>🐦</span>
              </div>
            </div>

            <div class="bg-white rounded-2xl p-8 shadow-xl border-2 border-pink-200">
              <h3 class="text-3xl font-bold text-pink-800 mb-6 flex items-center">
                <span class="mr-3">🌟</span>
                Nuestra Visión
              </h3>
              <p class="text-pink-600 text-lg leading-relaxed">
                Ser la clínica veterinaria líder en innovación y cuidado integral,
                reconocida por nuestro compromiso con la salud animal y la satisfacción
                de nuestros clientes. Aspiramos a crear un mundo donde cada mascota
                reciba el mejor cuidado médico posible.
              </p>
              <div class="mt-6 flex space-x-4 text-4xl">
                <span>💖</span>
                <span>🏆</span>
                <span>🌈</span>
                <span>✨</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Botón WhatsApp Flotante -->
      <div class="fixed bottom-6 right-6 z-50">
        <button (click)="openWhatsApp()"
                class="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110">
          <span class="text-2xl">💬</span>
        </button>
      </div>
    </div>
  `,
})
export class HomeComponent implements OnInit {
  currentSlide = 0
  services: Service[] = [
    {
      name: "Hospitalización",
      description: "Cuidado intensivo 24/7 para mascotas que requieren observación médica especializada",
      price: "$150.000 - $300.000/día",
      icon: "🏥",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      name: "Exámenes de Laboratorio",
      description: "Análisis completos de sangre, orina y otros estudios diagnósticos",
      price: "$80.000 - $200.000",
      icon: "🔬",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      name: "Medicina General",
      description: "Consultas generales, vacunación, desparasitación y chequeos preventivos",
      price: "$60.000 - $120.000",
      icon: "👨‍⚕️",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      name: "Ecografía",
      description: "Diagnóstico por imágenes para evaluación de órganos internos",
      price: "$120.000 - $180.000",
      icon: "📱",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      name: "Tomografía",
      description: "Estudios avanzados de imagen para diagnósticos precisos",
      price: "$400.000 - $600.000",
      icon: "🖥️",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      name: "Urgencias 24/7",
      description: "Atención de emergencia las 24 horas del día, todos los días del año",
      price: "$100.000 - $500.000",
      icon: "🚨",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      name: "Cirugía Mayor",
      description: "Procedimientos quirúrgicos complejos con tecnología de vanguardia",
      price: "$800.000 - $2.000.000",
      icon: "⚕️",
      image: "/placeholder.svg?height=300&width=400",
    },
    {
      name: "Cirugía Menor",
      description: "Procedimientos ambulatorios como esterilización y extracciones",
      price: "$200.000 - $500.000",
      icon: "🔧",
      image: "/placeholder.svg?height=300&width=400",
    },
  ]

  ngOnInit() {
    // Auto-avanzar el carousel cada 5 segundos
    setInterval(() => {
      this.nextSlide()
    }, 5000)
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.services.length
  }

  prevSlide() {
    this.currentSlide = this.currentSlide === 0 ? this.services.length - 1 : this.currentSlide - 1
  }

  goToSlide(index: number) {
    this.currentSlide = index
  }

  openWhatsApp() {
    window.open("https://wa.me/573001234567?text=Hola, necesito información sobre los servicios veterinarios", "_blank")
  }
}
