class AppointmentManager {
    appointments = []
    constructor(id, turno, fecha){
        this.appointments.push({
            id, turno, fecha
        })
    }

    addAppointment(id, turno, fecha){
        for(let i=0; i<this.appointments.length; i++){
            if(this.appointments[i].id == id || id == undefined){
                console.log("Error al registrar el turno")
                return;
            } 
            this.appointments.push({
                id, turno, fecha
            })
            console.log("Turno Añadido")
            return;
        }   
    }

    getAppointment(){
        return console.table(this.appointments)
    }

    getAppointmentbyId(id){
        for (let i = 0; i < this.appointments.length; i++) {
            if (this.appointments[i].id == id) {
                return console.table(this.appointments[i])
            }
        }
        console.log("Turno no encontrado")
    }
}

export default AppointmentManager