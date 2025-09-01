const urlBase = 'http://localhost:4500/api';
const contenedorAsistencias = document.getElementById('datos-asistencias-personal');
const formAsistenciaPersonal = document.getElementById('form-asistencia-personal');
const errorAsistenciaPersonal = document.getElementById('error-asistencia-personal');
const selectPersonal = document.getElementById('id_personal');

const cargarAsistencias = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                <a href="#" onclick="editarAsistencia(${dato.id_asistencia_personal}, ${dato.id_personal}, '${dato.fecha}', '${dato.estado}')">
                    Personal: ${dato.NombrePersonal} - Fecha: ${dato.fecha} - Estado: ${dato.estado}
                </a>
            </li>
        `;
    });
    contenedorAsistencias.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/asistencias-personal`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarAsistencias(data))
.catch(err => {
    errorAsistenciaPersonal.textContent = 'Error: ' + err.message;
});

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

// Actualizar Asistencia
formAsistenciaPersonal.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('id_asistencia_personal').value;
    if (!id) {
        errorAsistenciaPersonal.textContent = 'Selecciona una asistencia para actualizar';
        return;
    }
    const data = {
        id_personal: parseInt(document.getElementById('id_personal').value),
        fecha: document.getElementById('fecha').value,
        estado: document.getElementById('estado').value
    };

    if (!data.id_personal || !data.fecha || !data.estado) {
        errorAsistenciaPersonal.textContent = 'Todos los campos son obligatorios';
        return;
    }

    fetch(`${urlBase}/asistencias-personal/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formAsistenciaPersonal.reset();
        document.getElementById('id_asistencia_personal').value = '';
        fetch(`${urlBase}/asistencias-personal`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
            .then(response => response.json())
            .then(data => cargarAsistencias(data));
    })
    .catch(err => {
        errorAsistenciaPersonal.textContent = 'Error: ' + err.message;
    });
});

function editarAsistencia(id, id_personal, fecha, estado) {
    document.getElementById('id_asistencia_personal').value = id;
    document.getElementById('id_personal').value = id_personal;
    document.getElementById('fecha').value = fecha;
    document.getElementById('estado').value = estado;
}

document.getElementById('cancelar').addEventListener('click', () => {
    formAsistenciaPersonal.reset();
    document.getElementById('id_asistencia_personal').value = '';
    errorAsistenciaPersonal.textContent = '';
});