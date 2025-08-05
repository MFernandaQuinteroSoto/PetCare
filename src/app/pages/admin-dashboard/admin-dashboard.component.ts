import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"

interface Staff {
  id: number
  name: string
  role: string
  email: string
  phone: string
}

interface Appointment {
  id: number
  petName: string
  ownerName: string
  service: string
  date: string
  time: string
  status: string
  price: number
}

@Component({
  selector: "app-admin-dashboard",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-8">
      <div class="container mx-auto px-4">
        <div class="bg-white rounded-2xl shadow-xl border-2 border-purple-200 p-8 mb-8">
          <h1 class="text-4xl font-bold text-purple-800 mb-2 flex items-center">
            <span class="mr-3">👨‍⚕️</span>
            Panel de Administración
          </h1>
          <p class="text-purple-600">Gestiona tu clínica veterinaria</p>
        </div>

        <!-- Navegación de Pestañas -->
        <div class="bg-white rounded-2xl shadow-xl border-2 border-purple-200 mb-8">
          <div class="flex border-b border-purple-200">
            <button *ngFor="let tab of tabs"
                    (click)="activeTab = tab.id"
                    [class]="'px-6 py-4 font-semibold transition-colors ' +
                    (activeTab === tab.id ? 'text-purple-800 border-b-2 border-purple-500 bg-purple-50' : 'text-purple-600 hover:text-purple-800')">
              {{tab.icon}} {{tab.name}}
            </button>
          </div>

          <div class="p-8">
            <!-- Gestión de Personal -->
            <div *ngIf="activeTab === 'staff'">
              <h2 class="text-2xl font-bold text-purple-800 mb-6">👥 Gestión de Personal</h2>

              <div class="bg-purple-50 rounded-lg p-6 mb-6">
                <h3 class="text-lg font-semibold text-purple-800 mb-4">Agregar Nuevo Personal</h3>
                <div class="grid md:grid-cols-2 gap-4">
                  <input [(ngModel)]="newStaff.name" placeholder="Nombre completo"
                         class="px-4 py-2 border border-purple-200 rounded-lg focus:border-purple-500 focus:outline-none">
                  <select [(ngModel)]="newStaff.role"
                          class="px-4 py-2 border border-purple-200 rounded-lg focus:border-purple-500 focus:outline-none">
                    <option value="">Seleccionar rol</option>
                    <option value="Veterinario">Veterinario</option>
                    <option value="Asistente">Asistente</option>
                    <option value="Recepcionista">Recepcionista</option>
                  </select>
                  <input [(ngModel)]="newStaff.email" placeholder="Email" type="email"
                         class="px-4 py-2 border border-purple-200 rounded-lg focus:border-purple-500 focus:outline-none">
                  <input [(ngModel)]="newStaff.phone" placeholder="Teléfono"
                         class="px-4 py-2 border border-purple-200 rounded-lg focus:border-purple-500 focus:outline-none">
                </div>
                <button (click)="addStaff()"
                        class="mt-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-colors">
                  ➕ Agregar Personal
                </button>
              </div>

              <div class="overflow-x-auto">
                <table class="w-full bg-white rounded-lg shadow">
                  <thead class="bg-purple-100">
                    <tr>
                      <th class="px-4 py-3 text-left text-purple-800">Nombre</th>
                      <th class="px-4 py-3 text-left text-purple-800">Rol</th>
                      <th class="px-4 py-3 text-left text-purple-800">Email</th>
                      <th class="px-4 py-3 text-left text-purple-800">Teléfono</th>
                      <th class="px-4 py-3 text-left text-purple-800">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let staff of staffList" class="border-b border-purple-100">
                      <td class="px-4 py-3">{{staff.name}}</td>
                      <td class="px-4 py-3">{{staff.role}}</td>
                      <td class="px-4 py-3">{{staff.email}}</td>
                      <td class="px-4 py-3">{{staff.phone}}</td>
                      <td class="px-4 py-3">
                        <button (click)="editStaff(staff)"
                                class="text-purple-600 hover:text-purple-800 mr-2">✏️</button>
                        <button (click)="deleteStaff(staff.id)"
                                class="text-red-600 hover:text-red-800">🗑️</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Gestión de Citas -->
            <div *ngIf="activeTab === 'appointments'">
              <h2 class="text-2xl font-bold text-purple-800 mb-6">📅 Gestión de Citas</h2>

              <div class="grid lg:grid-cols-3 gap-6 mb-6">
                <div class="bg-green-100 rounded-lg p-4 text-center">
                  <div class="text-2xl text-green-600 mb-2">✅</div>
                  <div class="text-lg font-semibold text-green-800">Confirmadas</div>
                  <div class="text-2xl font-bold text-green-600">{{getAppointmentsByStatus('confirmada').length}}</div>
                </div>
                <div class="bg-yellow-100 rounded-lg p-4 text-center">
                  <div class="text-2xl text-yellow-600 mb-2">⏳</div>
                  <div class="text-lg font-semibold text-yellow-800">Pendientes</div>
                  <div class="text-2xl font-bold text-yellow-600">{{getAppointmentsByStatus('pendiente').length}}</div>
                </div>
                <div class="bg-blue-100 rounded-lg p-4 text-center">
                  <div class="text-2xl text-blue-600 mb-2">🏥</div>
                  <div class="text-lg font-semibold text-blue-800">Completadas</div>
                  <div class="text-2xl font-bold text-blue-600">{{getAppointmentsByStatus('completada').length}}</div>
                </div>
              </div>

              <div class="overflow-x-auto">
                <table class="w-full bg-white rounded-lg shadow">
                  <thead class="bg-purple-100">
                    <tr>
                      <th class="px-4 py-3 text-left text-purple-800">Mascota</th>
                      <th class="px-4 py-3 text-left text-purple-800">Dueño</th>
                      <th class="px-4 py-3 text-left text-purple-800">Servicio</th>
                      <th class="px-4 py-3 text-left text-purple-800">Fecha</th>
                      <th class="px-4 py-3 text-left text-purple-800">Estado</th>
                      <th class="px-4 py-3 text-left text-purple-800">Precio</th>
                      <th class="px-4 py-3 text-left text-purple-800">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let appointment of appointments" class="border-b border-purple-100">
                      <td class="px-4 py-3">🐕 {{appointment.petName}}</td>
                      <td class="px-4 py-3">{{appointment.ownerName}}</td>
                      <td class="px-4 py-3">{{appointment.service}}</td>
                      <td class="px-4 py-3">{{appointment.date}} {{appointment.time}}</td>
                      <td class="px-4 py-3">
                        <span [class]="getStatusClass(appointment.status)">
                          {{appointment.status}}
                        </span>
                      </td>
                      <td class="px-4 py-3">\${{appointment.price.toLocaleString()}}</td>
                      <td class="px-4 py-3">
                        <button (click)="generateInvoice(appointment)"
                                class="text-green-600 hover:text-green-800 mr-2" title="Generar Factura">🧾</button>
                        <button (click)="generateQR(appointment)"
                                class="text-blue-600 hover:text-blue-800 mr-2" title="Generar QR">📱</button>
                        <button (click)="sendEmail(appointment)"
                                class="text-purple-600 hover:text-purple-800" title="Enviar Email">📧</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <!-- Historiales Médicos -->
            <div *ngIf="activeTab === 'medical'">
              <h2 class="text-2xl font-bold text-purple-800 mb-6">📋 Historiales Médicos</h2>

              <div class="bg-purple-50 rounded-lg p-6 mb-6">
                <h3 class="text-lg font-semibold text-purple-800 mb-4">Crear Nuevo Historial</h3>
                <div class="grid md:grid-cols-2 gap-4 mb-4">
                  <input [(ngModel)]="newMedicalRecord.petName" placeholder="Nombre de la mascota"
                         class="px-4 py-2 border border-purple-200 rounded-lg focus:border-purple-500 focus:outline-none">
                  <input [(ngModel)]="newMedicalRecord.ownerName" placeholder="Nombre del dueño"
                         class="px-4 py-2 border border-purple-200 rounded-lg focus:border-purple-500 focus:outline-none">
                  <input [(ngModel)]="newMedicalRecord.species" placeholder="Especie"
                         class="px-4 py-2 border border-purple-200 rounded-lg focus:border-purple-500 focus:outline-none">
                  <input [(ngModel)]="newMedicalRecord.breed" placeholder="Raza"
                         class="px-4 py-2 border border-purple-200 rounded-lg focus:border-purple-500 focus:outline-none">
                </div>
                <textarea [(ngModel)]="newMedicalRecord.diagnosis" placeholder="Diagnóstico y recomendaciones"
                          class="w-full px-4 py-2 border border-purple-200 rounded-lg focus:border-purple-500 focus:outline-none h-24 mb-4"></textarea>
                <button (click)="addMedicalRecord()"
                        class="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-colors">
                  📋 Crear Historial
                </button>
              </div>

              <div class="grid gap-4">
                <div *ngFor="let record of medicalRecords"
                     class="bg-white rounded-lg shadow-lg border-2 border-purple-200 p-6">
                  <div class="flex justify-between items-start mb-4">
                    <div>
                      <h3 class="text-xl font-bold text-purple-800">🐕 {{record.petName}}</h3>
                      <p class="text-purple-600">Dueño: {{record.ownerName}}</p>
                      <p class="text-purple-600">{{record.species}} - {{record.breed}}</p>
                    </div>
                    <div class="text-sm text-purple-500">
                      {{record.date}}
                    </div>
                  </div>
                  <div class="bg-purple-50 rounded-lg p-4">
                    <h4 class="font-semibold text-purple-800 mb-2">Diagnóstico y Recomendaciones:</h4>
                    <p class="text-purple-700">{{record.diagnosis}}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class AdminDashboardComponent {
  activeTab = "staff"

  tabs = [
    { id: "staff", name: "Personal", icon: "👥" },
    { id: "appointments", name: "Citas", icon: "📅" },
    { id: "medical", name: "Historiales", icon: "📋" },
  ]

  newStaff = { name: "", role: "", email: "", phone: "" }

  staffList: Staff[] = [
    { id: 1, name: "Dr. María González", role: "Veterinario", email: "maria@petcare.com", phone: "+57 300 123 4567" },
    { id: 2, name: "Carlos Rodríguez", role: "Asistente", email: "carlos@petcare.com", phone: "+57 300 234 5678" },
    { id: 3, name: "Ana López", role: "Recepcionista", email: "ana@petcare.com", phone: "+57 300 345 6789" },
  ]

  appointments: Appointment[] = [
    {
      id: 1,
      petName: "Max",
      ownerName: "Juan Pérez",
      service: "Consulta General",
      date: "2024-01-15",
      time: "10:00",
      status: "confirmada",
      price: 80000,
    },
    {
      id: 2,
      petName: "Luna",
      ownerName: "María García",
      service: "Vacunación",
      date: "2024-01-15",
      time: "11:00",
      status: "pendiente",
      price: 60000,
    },
    {
      id: 3,
      petName: "Rocky",
      ownerName: "Pedro Silva",
      service: "Cirugía Menor",
      date: "2024-01-16",
      time: "09:00",
      status: "completada",
      price: 300000,
    },
  ]

  newMedicalRecord = { petName: "", ownerName: "", species: "", breed: "", diagnosis: "" }

  medicalRecords = [
    {
      id: 1,
      petName: "Max",
      ownerName: "Juan Pérez",
      species: "Perro",
      breed: "Golden Retriever",
      diagnosis:
        "Consulta de rutina. Mascota en buen estado general. Se recomienda continuar con desparasitación mensual.",
      date: "2024-01-10",
    },
  ]

  addStaff() {
    if (this.newStaff.name && this.newStaff.role && this.newStaff.email) {
      const newId = Math.max(...this.staffList.map((s) => s.id)) + 1
      this.staffList.push({ ...this.newStaff, id: newId })
      this.newStaff = { name: "", role: "", email: "", phone: "" }
      alert("Personal agregado exitosamente! 🎉")
    }
  }

  editStaff(staff: Staff) {
    alert(`Editando: ${staff.name} - Función en desarrollo 🔧`)
  }

  deleteStaff(id: number) {
    if (confirm("¿Estás seguro de eliminar este personal?")) {
      this.staffList = this.staffList.filter((s) => s.id !== id)
      alert("Personal eliminado 🗑️")
    }
  }

  getAppointmentsByStatus(status: string) {
    return this.appointments.filter((a) => a.status === status)
  }

  getStatusClass(status: string) {
    const classes = {
      confirmada: "px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm",
      pendiente: "px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm",
      completada: "px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-sm",
    }
    return classes[status as keyof typeof classes] || ""
  }

  generateInvoice(appointment: Appointment) {
    alert(
      `Generando factura para ${appointment.petName} - ${appointment.ownerName} 🧾\nTotal: $${appointment.price.toLocaleString()}`,
    )
  }

  generateQR(appointment: Appointment) {
    alert(`Generando código QR para pago de ${appointment.petName} 📱\nMonto: $${appointment.price.toLocaleString()}`)
  }

  sendEmail(appointment: Appointment) {
    alert(`Enviando factura por email para ${appointment.petName} 📧\nDestinatario: ${appointment.ownerName}`)
  }

  addMedicalRecord() {
    if (this.newMedicalRecord.petName && this.newMedicalRecord.ownerName && this.newMedicalRecord.diagnosis) {
      const newRecord = {
        ...this.newMedicalRecord,
        id: this.medicalRecords.length + 1,
        date: new Date().toLocaleDateString(),
      }
      this.medicalRecords.push(newRecord)
      this.newMedicalRecord = { petName: "", ownerName: "", species: "", breed: "", diagnosis: "" }
      alert("Historial médico creado exitosamente! 📋")
    }
  }
}
