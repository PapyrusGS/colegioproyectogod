const urlBase = 'http://localhost:4500/api';
const contenedorHorarios = document.getElementById('datos-horarios');
const errorHorario = document.getElementById('error-horario');

const cargarHorarios = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `<li>${dato.NombreGrado} - ${dato.NombreAula} (${dato.dia}, ${dato.hora_inicio} - ${dato.hora_fin})</li>`;
    });
    contenedorHorarios.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/horarios`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarHorarios(data))
.catch(err => {
    errorHorario.textContent = 'Error: ' + err.message;
});