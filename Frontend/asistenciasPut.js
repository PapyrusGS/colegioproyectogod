const urlBase = 'http://localhost:4500/api';
const contenedorAsistencias = document.getElementById('datos-asistencias');
const formAsistencia = document.getElementById('form-asistencia');
const errorAsistencia = document.getElementById('error-asistencia');
const selectEstudiante = document.getElementById('id_estudiante');
const selectHorario = document.getElementById('id_horario');

const cargarAsistencias = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                <a href="#" onclick="editarAsistencia(${dato.id_asistencia}, ${dato.id_estudiante}, ${dato.id_horario}, '${dato.fecha}', '${dato.estado}')">
                    Estudiante: ${dato.NombreEstudiante} - Día: ${dato.DiaHorario} - Fecha: ${dato.fecha} - Estado: ${dato.estado}
                </a>
            </li>
        `;
    });
    contenedorAsistencias.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/asistencias`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarAsistencias(data))
.catch(err => {
    errorAsistencia.textContent = 'Error: ' + err.message;
});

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

// Actualizar Asistencia
formAsistencia.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('id_asistencia').value;
    if (!id) {
        errorAsistencia.textContent = 'Selecciona una asistencia para actualizar';
        return;
    }
    const data = {
        id_estudiante: parseInt(document.getElementById('id_estudiante').value),
        id_horario: parseInt(document.getElementById('id_horario').value),
        fecha: document.getElementById('fecha').value,
        estado: document.getElementById('estado').value
    };

    fetch(`${urlBase}/asistencias/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formAsistencia.reset();
        document.getElementById('id_asistencia').value = '';
        fetch(`${urlBase}/asistencias`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
            .then(response => response.json())
            .then(data => cargarAsistencias(data));
    })
    .catch(err => {
        errorAsistencia.textContent = 'Error: ' + err.message;
    });
});

function editarAsistencia(id, id_estudiante, id_horario, fecha, estado) {
    document.getElementById('id_asistencia').value = id;
    document.getElementById('id_estudiante').value = id_estudiante;
    document.getElementById('id_horario').value = id_horario;
    document.getElementById('fecha').value = fecha;
    document.getElementById('estado').value = estado;
}

document.getElementById('cancelar').addEventListener('click', () => {
    formAsistencia.reset();
    document.getElementById('id_asistencia').value = '';
    errorAsistencia.textContent = '';
});