const urlBase = 'http://localhost:4500/api';
const contenedorEstudiantesGrados = document.getElementById('datos-estudiantes-grados');
const errorEstudianteGrado = document.getElementById('error-estudiante-grado');

const cargarEstudiantesGrados = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `<li>${dato.NombreEstudiante} - ${dato.NombreGrado} (${dato.anio_academico})</li>`;
    });
    contenedorEstudiantesGrados.innerHTML = resultado;
};

fetch(`${urlBase}/estudiantes-grados`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarEstudiantesGrados(data))
.catch(err => {
    errorEstudianteGrado.textContent = 'Error: ' + err.message;
});