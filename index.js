const express = require('express');
const miGrupo = require('./Grupo');
const app = express();

app.get('/alumnos', (req, res) => {
    res.json(miGrupo.listar());
});

app.get('/alumnos/:id', (req, res) => {
    const alumno = miGrupo.buscar(req.params.id);
    alumno ? res.json(alumno) : res.status(404).send();
});

app.delete('/alumnos/:id', (req, res) => {
    const exito = miGrupo.eliminar(req.params.id);
    res.status(exito ? 200 : 404).send();
});

app.listen(3000);