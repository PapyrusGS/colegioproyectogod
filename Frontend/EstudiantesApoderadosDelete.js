const urlBase = 'http://localhost:4500/api';
const contenedorEstudiantesApoderados = document.getElementById('datos-estudiantes-apoderados');
const errorEstudianteApoderado = document.getElementById('error-estudiante-apoderado');

const cargarEstudiantesApoderados = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                ${dato.NombreEstudiante} - ${dato.NombreApoderado} (${dato.Relacion})
                <button onclick="eliminarEstudianteApoderado(${dato.id_estudiante_apoderado})">Eliminar</button>
            </li>
        `;
    });
    contenedorEstudiantesApoderados.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/estudiantes-apoderados`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarEstudiantesApoderados(data))
.catch(err => {
    errorEstudianteApoderado.textContent = 'Error: ' + err.message;
});

function eliminarEstudianteApoderado(id) {
    if (confirm('¿Estás seguro de eliminar esta relación estudiante-apoderado?')) {
        fetch(`${urlBase}/estudiantes-apoderados/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => {
            alert(data.mensaje);
            fetch(`${urlBase}/estudiantes-apoderados`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
                .then(response => response.json())
                .then(data => cargarEstudiantesApoderados(data));
        })
        .catch(err => {
            errorEstudianteApoderado.textContent = 'Error: ' + err.message;
        });
    }
}