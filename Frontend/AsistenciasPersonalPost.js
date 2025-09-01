const urlBase = 'http://localhost:4500/api';
const formAsistenciaPersonal = document.getElementById('form-asistencia-personal');
const errorAsistenciaPersonal = document.getElementById('error-asistencia-personal');
const selectPersonal = document.getElementById('id_personal');

// Cargar personal
fetch(`${urlBase}/personal`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => {
    data.forEach(personal => {
        const option = document.createElement('option');
        option.value = personal.id_personal;
        option.textContent = `${personal.nombre} ${personal.apellido1} ${personal.apellido2 || ''} - ${personal.NombreCargo}`;
        selectPersonal.appendChild(option);
    });
})
.catch(err => {
    errorAsistenciaPersonal.textContent = 'Error al cargar personal: ' + err.message;
});

// Crear Asistencia
formAsistenciaPersonal.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
        id_personal: parseInt(document.getElementById('id_personal').value),
        fecha: document.getElementById('fecha').value,
        estado: document.getElementById('estado').value
    };

    if (!data.id_personal || !data.fecha || !data.estado) {
        errorAsistenciaPersonal.textContent = 'Todos los campos son obligatorios';
        return;
    }

    fetch(`${urlBase}/asistencias-personal`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formAsistenciaPersonal.reset();
    })
    .catch(err => {
        errorAsistenciaPersonal.textContent = 'Error: ' + err.message;
    });
});