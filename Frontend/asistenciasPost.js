const urlBase = 'http://localhost:4500/api';
const formAsistencia = document.getElementById('form-asistencia');
const errorAsistencia = document.getElementById('error-asistencia');
const selectEstudiante = document.getElementById('id_estudiante');
const selectHorario = document.getElementById('id_horario');

// Cargar estudiantes
fetch(`${urlBase}/estudiantes`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => {
    data.forEach(estudiante => {
        const option = document.createElement('option');
        option.value = estudiante.id_estudiante;
        option.textContent = `${estudiante.nombre} ${estudiante.apellido1}`;
        selectEstudiante.appendChild(option);
    });
})
.catch(err => {
    errorAsistencia.textContent = 'Error al cargar estudiantes: ' + err.message;
});

// Cargar horarios
fetch(`${urlBase}/horarios`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => {
    data.forEach(horario => {
        const option = document.createElement('option');
        option.value = horario.id_horario;
        option.textContent = `${horario.NombreGrado} - ${horario.dia} (${horario.hora_inicio} - ${horario.hora_fin})`;
        selectHorario.appendChild(option);
    });
})
.catch(err => {
    errorAsistencia.textContent = 'Error al cargar horarios: ' + err.message;
});

// Crear Asistencia
formAsistencia.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
        id_estudiante: parseInt(document.getElementById('id_estudiante').value),
        id_horario: parseInt(document.getElementById('id_horario').value),
        fecha: document.getElementById('fecha').value,
        estado: document.getElementById('estado').value
    };

    fetch(`${urlBase}/asistencias`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formAsistencia.reset();
    })
    .catch(err => {
        errorAsistencia.textContent = 'Error: ' + err.message;
    });
});