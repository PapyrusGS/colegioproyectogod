const urlBase = 'http://localhost:4500/api';
const contenedorAsistencias = document.getElementById('datos-asistencias-personal');
const errorAsistenciaPersonal = document.getElementById('error-asistencia-personal');

const cargarAsistencias = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                Personal: ${dato.NombrePersonal} - Fecha: ${dato.fecha} - Estado: ${dato.estado}
            </li>
        `;
    });
    contenedorAsistencias.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/asistencias-personal`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarAsistencias(data))
.catch(err => {
    errorAsistenciaPersonal.textContent = 'Error: ' + err.message;
});