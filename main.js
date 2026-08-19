import AppointmentManager from "./managers/AppointmentManager.js"

let turnos = new AppointmentManager()

console.log(turnos)

turnos.addAppointment(1, "Resonancia", "14-12-12")

turnos.addAppointment(2, "Cardiometría", "11-1-97")

turnos.addAppointment(3, "Rinoplastia", "6-6-67")

turnos.getAppointment()

turnos.getAppointmentbyId(3)

turnos.getAppointmentbyId(0)

turnos.addAppointment()

turnos.addAppointment(1, "a", "a")

