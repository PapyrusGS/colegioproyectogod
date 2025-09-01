const urlBase = 'http://localhost:4500/api';
const contenedorAsistencias = document.getElementById('datos-asistencias');
const errorAsistencia = document.getElementById('error-asistencia');

const cargarAsistencias = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                Estudiante: ${dato.NombreEstudiante} - Día: ${dato.DiaHorario} - Fecha: ${dato.fecha} - Estado: ${dato.estado}
            </li>
        `;
    });
    contenedorAsistencias.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/asistencias`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarAsistencias(data))
.catch(err => {
    errorAsistencia.textContent = 'Error: ' + err.message;
});