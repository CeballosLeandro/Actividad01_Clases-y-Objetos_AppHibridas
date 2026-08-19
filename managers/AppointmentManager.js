import fs from 'fs'

class AppointmentManager {
    appointments = []
    route = './appointments.json'

    constructor() {
        this.leerAppointments()
    }

    addAppointment(id, turno, fecha) {

        if (id === undefined) {
            console.log("Error al registrar el turno")
            return
        }

        // Verificamos que no exista otro turno con el mismo ID
        for (let i = 0; i < this.appointments.length; i++) {
            if (this.appointments[i].id == id) {
                console.log("Error al registrar el turno")
                return
            }
        }

        // Agregamos el nuevo appointment
        this.appointments.push({
            id,
            turno,
            fecha
        })

        // Guardamos los cambios en el JSON
        this.saveAppointment()
        console.log("Turno añadido")
    }

    getAppointment() {
        console.table(this.appointments)
    }

    getAppointmentbyId(id) {
        for (let i = 0; i < this.appointments.length; i++) {

            if (this.appointments[i].id == id) {
                return console.table(this.appointments[i])
            }
        }
        console.log("Turno no encontrado")
    }

    saveAppointment() {
        const data = JSON.stringify(
            this.appointments,
            null,
            2
        )
        fs.writeFileSync(this.route, data)
    }

    leerAppointments() {
        if (!fs.existsSync(this.route)) {
            this.appointments = []
            return
        }
        const data = fs.readFileSync(
            this.route,
            'utf-8'
        )
        this.appointments = JSON.parse(data)
    }
}

export default AppointmentManager