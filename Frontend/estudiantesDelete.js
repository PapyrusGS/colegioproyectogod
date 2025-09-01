const urlBase = 'http://localhost:4500/api';
const contenedorEstudiantes = document.getElementById('datos-estudiantes');
const errorEstudiante = document.getElementById('error-estudiante');

const cargarEstudiantes = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                ${dato.nombre} ${dato.apellido1} ${dato.apellido2 || ''} - CI: ${dato.ci}
                <button onclick="eliminarEstudiante(${dato.id_estudiante})">Eliminar</button>
            </li>
        `;
    });
    contenedorEstudiantes.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/estudiantes`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarEstudiantes(data))
.catch(err => {
    errorEstudiante.textContent = 'Error: ' + err.message;
});

function eliminarEstudiante(id) {
    if (confirm('¿Estás seguro de eliminar este estudiante?')) {
        fetch(`${urlBase}/estudiantes/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => {
            alert(data.mensaje);
            fetch(`${urlBase}/estudiantes`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
                .then(response => response.json())
                .then(data => cargarEstudiantes(data));
        })
        .catch(err => {
            errorEstudiante.textContent = 'Error: ' + err.message;
        });
    }
}