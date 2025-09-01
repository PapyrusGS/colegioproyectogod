const urlBase = 'http://localhost:4500/api';
const contenedorCalificaciones = document.getElementById('datos-calificaciones');
const errorCalificacion = document.getElementById('error-calificacion');

const cargarCalificaciones = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                Estudiante: ${dato.NombreEstudiante} - Asignatura: ${dato.NombreAsignatura} - Nota: ${dato.nota} - Fecha: ${dato.fecha}
                <button onclick="eliminarCalificacion(${dato.id_calificacion})">Eliminar</button>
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

function eliminarCalificacion(id) {
    if (confirm('¿Estás seguro de eliminar esta calificación?')) {
        fetch(`${urlBase}/calificaciones/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => {
            alert(data.mensaje);
            fetch(`${urlBase}/calificaciones`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
                .then(response => response.json())
                .then(data => cargarCalificaciones(data));
        })
        .catch(err => {
            errorCalificacion.textContent = 'Error: ' + err.message;
        });
    }
}