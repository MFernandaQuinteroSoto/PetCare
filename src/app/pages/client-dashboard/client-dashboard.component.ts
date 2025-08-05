import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"

//linea 58: service.price.toLocaleString()
//linea 78: getSelectedServicePrice()  getSelectedServicePrice() * 0.5
//linea 136: appointment.price.toLocaleString()
//linea 174: service.price.toLocaleString()
// {{service.name}} - ${{servide.price }}

interface TimeSlot {
  time: string
  available: boolean
}

interface Service {
  name: string
  price: number
  description: string
}

@Component({
  selector: 'app-client-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-8">
      <div class="container mx-auto px-4">
        <div class="bg-white rounded-2xl shadow-xl border-2 border-purple-200 p-8 mb-8">
          <h1 class="text-4xl font-bold text-purple-800 mb-2 flex items-center">
            <span class="mr-3">🐕</span>
            Portal del Cliente
          </h1>
          <p class="text-purple-600">Programa citas y gestiona la salud de tu mascota</p>
        </div>

        <!-- Navegación de Pestañas -->
        <div class="bg-white rounded-2xl shadow-xl border-2 border-purple-200 mb-8">
          <div class="flex border-b border-purple-200 overflow-x-auto">
            <button *ngFor="let tab of tabs"
                    (click)="activeTab = tab.id"
                    [class]="'px-6 py-4 font-semibold transition-colors whitespace-nowrap ' +
                    (activeTab === tab.id ? 'text-purple-800 border-b-2 border-purple-500 bg-purple-50' : 'text-purple-600 hover:text-purple-800')">
              {{tab.icon}} {{tab.name}}
            </button>
          </div>

          <div class="p-8">
            <!-- Programar Cita -->
            <div *ngIf="activeTab === 'appointment'">
              <h2 class="text-2xl font-bold text-purple-800 mb-6">📅 Programar Nueva Cita</h2>

              <div class="grid lg:grid-cols-2 gap-8">
                <div>
                  <div class="bg-purple-50 rounded-lg p-6 mb-6">
                    <h3 class="text-lg font-semibold text-purple-800 mb-4">Información de la Mascota</h3>
                    <div class="space-y-4">
                      <input [(ngModel)]="appointmentForm.petName" placeholder="Nombre de la mascota"
                             class="w-full px-4 py-2 border border-purple-200 rounded-lg focus:border-purple-500 focus:outline-none">
                      <select [(ngModel)]="appointmentForm.service"
                              class="w-full px-4 py-2 border border-purple-200 rounded-lg focus:border-purple-500 focus:outline-none">
                        <option value="">Seleccionar servicio</option>
                        <option *ngFor="let service of services" [value]="service.name">\
                          
                        </option>
                      </select>
                      <input [(ngModel)]="appointmentForm.date" type="date"
                             class="w-full px-4 py-2 border border-purple-200 rounded-lg focus:border-purple-500 focus:outline-none">
                    </div>
                  </div>

                  <div class="bg-pink-50 rounded-lg p-6">
                    <h3 class="text-lg font-semibold text-pink-800 mb-4">💰 Información de Pago</h3>
                    <div class="mb-4">
                      <p class="text-pink-700 mb-2">
                        <strong>Servicio:</strong> {{appointmentForm.service || 'No seleccionado'}}
                      </p>
                      <p class="text-pink-700 mb-2">
                        <strong>Precio total:</strong> 
                      </p>
                      <p class="text-pink-700 mb-4">
                        <strong>Pago parcial requerido (50%):</strong>
                      </p>
                    </div>
                    <input [(ngModel)]="appointmentForm.email" type="email" placeholder="Email para confirmación"
                           class="w-full px-4 py-2 border border-pink-200 rounded-lg focus:border-pink-500 focus:outline-none mb-4">
                    <label class="flex items-center space-x-2 text-pink-700">
                      <input [(ngModel)]="appointmentForm.sendReminder" type="checkbox" class="rounded">
                      <span>📧 Enviar recordatorio por email</span>
                    </label>
                  </div>
                </div>

                <div>
                  <div class="bg-green-50 rounded-lg p-6">
                    <h3 class="text-lg font-semibold text-green-800 mb-4">🕐 Horarios Disponibles</h3>
                    <div class="grid grid-cols-3 gap-2 mb-6">
                      <button *ngFor="let slot of timeSlots"
                              (click)="selectTime(slot.time)"
                              [disabled]="!slot.available"
                              [class]="'px-3 py-2 rounded-lg text-sm font-medium transition-colors ' +
                              (slot.available ?
                                (appointmentForm.time === slot.time ? 'bg-green-500 text-white' : 'bg-white text-green-700 border border-green-200 hover:bg-green-100') :
                                'bg-gray-200 text-gray-500 cursor-not-allowed')">
                        {{slot.time}}
                      </button>
                    </div>

                    <div class="text-center">
                      <button (click)="scheduleAppointment()"
                              [disabled]="!isFormValid()"
                              class="bg-gradient-to-r from-green-500 to-blue-500 text-white px-8 py-3 rounded-lg hover:from-green-600 hover:to-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-semibold">
                        🎯 Programar Cita
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Mis Citas -->
            <div *ngIf="activeTab === 'my-appointments'">
              <h2 class="text-2xl font-bold text-purple-800 mb-6">📋 Mis Citas</h2>

              <div class="grid gap-6">
                <div *ngFor="let appointment of myAppointments"
                     class="bg-white rounded-lg shadow-lg border-2 border-purple-200 p-6">
                  <div class="flex justify-between items-start mb-4">
                    <div>
                      <h3 class="text-xl font-bold text-purple-800">🐕 {{appointment.petName}}</h3>
                      <p class="text-purple-600">{{appointment.service}}</p>
                      <p class="text-purple-600">📅 {{appointment.date}} a las {{appointment.time}}</p>
                    </div>
                    <div class="text-right">
                      <span [class]="getStatusClass(appointment.status)">
                        {{appointment.status}}
                      </span>
                      <p class="text-lg font-bold text-purple-800 mt-2">\
                        
                      </p>
                    </div>
                  </div>

                  <div class="flex space-x-3">
                    <button (click)="payAppointment(appointment)"
                            class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors">
                      💳 Pagar
                    </button>
                    <button (click)="rescheduleAppointment(appointment)"
                            class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors">
                      📅 Reprogramar
                    </button>
                    <button (click)="cancelAppointment(appointment)"
                            class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors">
                      ❌ Cancelar
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Servicios -->
            <div *ngIf="activeTab === 'services'">
              <h2 class="text-2xl font-bold text-purple-800 mb-6">🏥 Nuestros Servicios</h2>

              <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div *ngFor="let service of services"
                     class="bg-white rounded-lg shadow-lg border-2 border-purple-200 p-6 hover:shadow-xl transition-shadow">
                  <div class="text-center mb-4">
                    <div class="text-4xl mb-2">{{getServiceIcon(service.name)}}</div>
                    <h3 class="text-xl font-bold text-purple-800">{{service.name}}</h3>
                  </div>
                  <p class="text-purple-600 mb-4 text-sm">{{service.description}}</p>
                  <div class="text-center">
                    <div class="text-2xl font-bold text-purple-800 mb-3">
                    
                    </div>
                    <button (click)="selectServiceForAppointment(service)"
                            class="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-colors">
                      📅 Agendar
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <!-- Historial -->
            <div *ngIf="activeTab === 'history'">
              <h2 class="text-2xl font-bold text-purple-800 mb-6">📋 Historial Médico</h2>

              <div class="grid gap-6">
                <div *ngFor="let record of medicalHistory"
                     class="bg-white rounded-lg shadow-lg border-2 border-purple-200 p-6">
                  <div class="flex justify-between items-start mb-4">
                    <div>
                      <h3 class="text-xl font-bold text-purple-800">🐕 {{record.petName}}</h3>
                      <p class="text-purple-600">{{record.service}}</p>
                      <p class="text-purple-600">📅 {{record.date}}</p>
                    </div>
                    <div class="text-right">
                      <button (click)="downloadInvoice(record)"
                              class="text-green-600 hover:text-green-800 mr-2" title="Descargar Factura">📄</button>
                      <button (click)="viewDetails(record)"
                              class="text-purple-600 hover:text-purple-800" title="Ver Detalles">👁️</button>
                    </div>
                  </div>

                  <div class="bg-purple-50 rounded-lg p-4">
                    <h4 class="font-semibold text-purple-800 mb-2">Diagnóstico:</h4>
                    <p class="text-purple-700 text-sm">{{record.diagnosis}}</p>
                  </div>

                  <div class="bg-pink-50 rounded-lg p-4 mt-4">
                    <h4 class="font-semibold text-pink-800 mb-2">Recomendaciones:</h4>
                    <p class="text-pink-700 text-sm">{{record.recommendations}}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Botón WhatsApp Flotante -->
        <div class="fixed bottom-6 right-6 z-50">
          <button (click)="openWhatsApp()"
                  class="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110">
            <span class="text-2xl">💬</span>
          </button>
        </div>
      </div>
    </div>
  `,
})
export class ClientDashboardComponent {
  activeTab = "appointment"

  tabs = [
    { id: "appointment", name: "Nueva Cita", icon: "📅" },
    { id: "my-appointments", name: "Mis Citas", icon: "📋" },
    { id: "services", name: "Servicios", icon: "🏥" },
    { id: "history", name: "Historial", icon: "📋" },
  ]

  appointmentForm = {
    petName: "",
    service: "",
    date: "",
    time: "",
    email: "",
    sendReminder: false,
  }

  services: Service[] = [
    { name: "Medicina General", price: 80000, description: "Consulta general, vacunación y chequeos preventivos" },
    { name: "Exámenes de Laboratorio", price: 150000, description: "Análisis de sangre, orina y otros estudios" },
    { name: "Ecografía", price: 180000, description: "Diagnóstico por imágenes de órganos internos" },
    { name: "Cirugía Menor", price: 350000, description: "Procedimientos ambulatorios como esterilización" },
    { name: "Urgencias", price: 200000, description: "Atención de emergencia 24/7" },
    { name: "Hospitalización", price: 250000, description: "Cuidado intensivo por día" },
  ]

  timeSlots: TimeSlot[] = [
    { time: "08:00", available: true },
    { time: "09:00", available: false },
    { time: "10:00", available: true },
    { time: "11:00", available: true },
    { time: "14:00", available: false },
    { time: "15:00", available: true },
    { time: "16:00", available: true },
    { time: "17:00", available: true },
  ]

  myAppointments = [
    {
      id: 1,
      petName: "Max",
      service: "Medicina General",
      date: "2024-01-20",
      time: "10:00",
      status: "confirmada",
      price: 80000,
    },
    {
      id: 2,
      petName: "Luna",
      service: "Vacunación",
      date: "2024-01-25",
      time: "15:00",
      status: "pendiente",
      price: 60000,
    },
  ]

  medicalHistory = [
    {
      id: 1,
      petName: "Max",
      service: "Consulta General",
      date: "2024-01-10",
      diagnosis: "Mascota en buen estado general. Peso adecuado.",
      recommendations: "Continuar con desparasitación mensual. Próxima cita en 6 meses.",
    },
  ]

  selectTime(time: string) {
    this.appointmentForm.time = time
  }

  getSelectedServicePrice(): number {
    const service = this.services.find((s) => s.name === this.appointmentForm.service)
    return service ? service.price : 0
  }

  isFormValid(): boolean {
    return !!(
      this.appointmentForm.petName &&
      this.appointmentForm.service &&
      this.appointmentForm.date &&
      this.appointmentForm.time &&
      this.appointmentForm.email
    )
  }

  scheduleAppointment() {
    if (this.isFormValid()) {
      const partialPayment = this.getSelectedServicePrice() * 0.5
      alert(
        `¡Cita programada exitosamente! 🎉\n\nDetalles:\n🐕 Mascota: ${this.appointmentForm.petName}\n🏥 Servicio: ${this.appointmentForm.service}\n📅 Fecha: ${this.appointmentForm.date} a las ${this.appointmentForm.time}\n💰 Pago parcial: $${partialPayment.toLocaleString()}\n📧 Confirmación enviada a: ${this.appointmentForm.email}`,
      )

      // Agregar a mis citas
      const newAppointment = {
        id: this.myAppointments.length + 1,
        petName: this.appointmentForm.petName,
        service: this.appointmentForm.service,
        date: this.appointmentForm.date,
        time: this.appointmentForm.time,
        status: "pendiente",
        price: this.getSelectedServicePrice(),
      }
      this.myAppointments.push(newAppointment)

      // Limpiar formulario
      this.appointmentForm = {
        petName: "",
        service: "",
        date: "",
        time: "",
        email: "",
        sendReminder: false,
      }

      this.activeTab = "my-appointments"
    }
  }

  getStatusClass(status: string) {
    const classes = {
      confirmada: "px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm",
      pendiente: "px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm",
      completada: "px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-sm",
    }
    return classes[status as keyof typeof classes] || ""
  }

  getServiceIcon(serviceName: string): string {
    const icons: { [key: string]: string } = {
      "Medicina General": "👨‍⚕️",
      "Exámenes de Laboratorio": "🔬",
      Ecografía: "📱",
      "Cirugía Menor": "🔧",
      Urgencias: "🚨",
      Hospitalización: "🏥",
    }
    return icons[serviceName] || "🐕"
  }

  selectServiceForAppointment(service: Service) {
    this.appointmentForm.service = service.name
    this.activeTab = "appointment"
  }

  payAppointment(appointment: any) {
    alert(
      `Procesando pago para ${appointment.petName} 💳\nMonto: $${appointment.price.toLocaleString()}\n\n¡Pago procesado exitosamente! ✅`,
    )
  }

  rescheduleAppointment(appointment: any) {
    alert(`Reprogramando cita para ${appointment.petName} 📅\nFunción en desarrollo 🔧`)
  }

  cancelAppointment(appointment: any) {
    if (confirm(`¿Estás seguro de cancelar la cita de ${appointment.petName}?`)) {
      this.myAppointments = this.myAppointments.filter((a) => a.id !== appointment.id)
      alert("Cita cancelada exitosamente ❌")
    }
  }

  downloadInvoice(record: any) {
    alert(`Descargando factura para ${record.petName} 📄\nServicio: ${record.service}\nFecha: ${record.date}`)
  }

  viewDetails(record: any) {
    alert(
      `Detalles completos para ${record.petName} 👁️\n\nServicio: ${record.service}\nFecha: ${record.date}\nDiagnóstico: ${record.diagnosis}\nRecomendaciones: ${record.recommendations}`,
    )
  }

  openWhatsApp() {
    window.open("https://wa.me/573001234567?text=Hola, necesito información sobre los servicios veterinarios", "_blank")
  }
}
