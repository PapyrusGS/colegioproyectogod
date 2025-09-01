const urlBase = 'http://localhost:4500/api';
const contenedorEstudiantesGrados = document.getElementById('datos-estudiantes-grados');
const errorEstudianteGrado = document.getElementById('error-estudiante-grado');

const cargarEstudiantesGrados = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                ${dato.NombreEstudiante} - ${dato.NombreGrado} (${dato.anio_academico})
                <button onclick="eliminarEstudianteGrado(${dato.id_estudiante_grado})">Eliminar</button>
            </li>
        `;
    });
    contenedorEstudiantesGrados.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/estudiantes-grados`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarEstudiantesGrados(data))
.catch(err => {
    errorEstudianteGrado.textContent = 'Error: ' + err.message;
});

function eliminarEstudianteGrado(id) {
    if (confirm('¿Estás seguro de eliminar esta relación estudiante-grado?')) {
        fetch(`${urlBase}/estudiantes-grados/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => {
            alert(data.mensaje);
            fetch(`${urlBase}/estudiantes-grados`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
                .then(response => response.json())
                .then(data => cargarEstudiantesGrados(data));
        })
        .catch(err => {
            errorEstudianteGrado.textContent = 'Error: ' + err.message;
        });
    }
}