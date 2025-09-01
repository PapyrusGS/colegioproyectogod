const urlBase = 'http://localhost:4500/api';
const formEstudianteApoderado = document.getElementById('form-estudiante-apoderado');
const errorEstudianteApoderado = document.getElementById('error-estudiante-apoderado');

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

const cargarApoderados = () => {
    fetch(`${urlBase}/apoderados`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
    .then(response => response.json())
    .then(data => {
        const select = document.getElementById('id_apoderado');
        select.innerHTML = '<option value="">Selecciona un apoderado</option>';
        data.forEach(apoderado => {
            select.innerHTML += `<option value="${apoderado.id_apoderado}">${apoderado.nombre} ${apoderado.apellido1}</option>`;
        });
    })
    .catch(err => console.log('Error al cargar apoderados:', err));
};

const cargarRelaciones = () => {
    fetch(`${urlBase}/relaciones`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
    .then(response => response.json())
    .then(data => {
        const select = document.getElementById('id_relacion');
        select.innerHTML = '<option value="">Selecciona una relación</option>';
        data.forEach(dato => {
            select.innerHTML += `<option value="${dato.id_relacion}">${dato.nombre}</option>`;
        });
    })
    .catch(err => console.log('Error al cargar relaciones:', err));
};

// Cargar opciones para los select
cargarEstudiantes();
cargarApoderados();
cargarRelaciones();

// Crear Relación Estudiante-Apoderado
formEstudianteApoderado.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
        id_estudiante: document.getElementById('id_estudiante').value,
        id_apoderado: document.getElementById('id_apoderado').value,
        id_relacion: document.getElementById('id_relacion').value
    };

    fetch(`${urlBase}/estudiantes-apoderados`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formEstudianteApoderado.reset();
    })
    .catch(err => {
        errorEstudianteApoderado.textContent = 'Error: ' + err.message;
    });
});