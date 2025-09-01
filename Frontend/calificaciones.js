const urlBase = 'http://localhost:4500/api';
const contenedorCalificaciones = document.getElementById('datos-calificaciones');
const errorCalificacion = document.getElementById('error-calificacion');

const cargarCalificaciones = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                Estudiante: ${dato.NombreEstudiante} - Asignatura: ${dato.NombreAsignatura} - Nota: ${dato.nota} - Fecha: ${dato.fecha}
            </li>
        `;
    });
    contenedorCalificaciones.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/calificaciones`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarCalificaciones(data))
.catch(err => {
    errorCalificacion.textContent = 'Error: ' + err.message;
});