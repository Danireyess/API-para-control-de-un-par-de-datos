class Alumno {
    constructor(cuenta, nombre) {
        this.cuenta = cuenta;
        this.nombre = nombre;
    }
}

class Grupo {
    constructor() {
        this.alumnos = [
            new Alumno("1", "Juan Pérez"),
            new Alumno("2", "María López")
        ];
    }

    listar() {
        return this.alumnos;
    }

    buscar(cuenta) {
        return this.alumnos.find(a => a.cuenta === cuenta);
    }

    eliminar(cuenta) {
        const longitudInicial = this.alumnos.length;
        this.alumnos = this.alumnos.filter(a => a.cuenta !== cuenta);
        return longitudInicial !== this.alumnos.length;
    }
}

module.exports = new Grupo();