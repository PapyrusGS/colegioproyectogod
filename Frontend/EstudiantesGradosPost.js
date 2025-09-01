const urlBase = 'http://localhost:4500/api';
const formEstudianteGrado = document.getElementById('form-estudiante-grado');
const errorEstudianteGrado = document.getElementById('error-estudiante-grado');

const cargarEstudiantes = () => {
    fetch(`${urlBase}/estudiantes`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
    .then(response => response.json())
    .then(data => {
        const select = document.getElementById('id_estudiante');
        select.innerHTML = '<option value="">Selecciona un estudiante</option>';
        data.forEach(estudiante => {
            select.innerHTML += `<option value="${estudiante.id_estudiante}">${estudiante.nombre} ${estudiante.apellido1}</option>`;
        });
    })
    .catch(err => console.log('Error al cargar estudiantes:', err));
};

const cargarGrados = () => {
    fetch(`${urlBase}/grados`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
    .then(response => response.json())
    .then(data => {
        const select = document.getElementById('id_grado');
        select.innerHTML = '<option value="">Selecciona un grado</option>';
        data.forEach(grado => {
            select.innerHTML += `<option value="${grado.id_grado}">${grado.nombre} (${grado.nivel})</option>`;
        });
    })
    .catch(err => console.log('Error al cargar grados:', err));
};

// Cargar opciones para los select
cargarEstudiantes();
cargarGrados();

// Crear Relación Estudiante-Grado
formEstudianteGrado.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
        id_estudiante: document.getElementById('id_estudiante').value,
        id_grado: document.getElementById('id_grado').value,
        anio_academico: document.getElementById('anio_academico').value
    };

    fetch(`${urlBase}/estudiantes-grados`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formEstudianteGrado.reset();
    })
    .catch(err => {
        errorEstudianteGrado.textContent = 'Error: ' + err.message;
    });
});