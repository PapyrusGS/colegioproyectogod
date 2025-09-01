const urlBase = 'http://localhost:4500/api';
const contenedorEstudiantesApoderados = document.getElementById('datos-estudiantes-apoderados');
const errorEstudianteApoderado = document.getElementById('error-estudiante-apoderado');

const cargarEstudiantesApoderados = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `<li>${dato.NombreEstudiante} - ${dato.NombreApoderado} (${dato.Relacion})</li>`;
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