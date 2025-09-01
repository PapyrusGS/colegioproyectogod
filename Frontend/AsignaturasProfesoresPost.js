const urlBase = 'http://localhost:4500/api';
const formAsignaturaProfesor = document.getElementById('form-asignatura-profesor');
const errorAsignaturaProfesor = document.getElementById('error-asignatura-profesor');

const cargarPersonal = () => {
    fetch(`${urlBase}/personal`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
    .then(response => response.json())
    .then(data => {
        const select = document.getElementById('id_personal');
        select.innerHTML = '<option value="">Selecciona un profesor</option>';
        data.forEach(personal => {
            select.innerHTML += `<option value="${personal.id_personal}">${personal.nombre} ${personal.apellido1}</option>`;
        });
    })
    .catch(err => console.log('Error al cargar personal:', err));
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
cargarPersonal();
cargarGrados();

// Crear Asignatura-Profesor
formAsignaturaProfesor.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
        id_personal: document.getElementById('id_personal').value,
        id_grado: document.getElementById('id_grado').value,
        nombre_asignatura: document.getElementById('nombre_asignatura').value
    };

    fetch(`${urlBase}/asignaturas-profesores`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formAsignaturaProfesor.reset();
    })
    .catch(err => {
        errorAsignaturaProfesor.textContent = 'Error: ' + err.message;
    });
});