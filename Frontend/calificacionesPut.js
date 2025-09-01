const urlBase = 'http://localhost:4500/api';
const contenedorCalificaciones = document.getElementById('datos-calificaciones');
const formCalificacion = document.getElementById('form-calificacion');
const errorCalificacion = document.getElementById('error-calificacion');
const selectEstudiante = document.getElementById('id_estudiante');
const selectAsignatura = document.getElementById('id_asignatura');

const cargarCalificaciones = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                <a href="#" onclick="editarCalificacion(${dato.id_calificacion}, ${dato.id_estudiante}, ${dato.id_asignatura}, ${dato.nota}, '${dato.fecha}')">
                    Estudiante: ${dato.NombreEstudiante} - Asignatura: ${dato.NombreAsignatura} - Nota: ${dato.nota} - Fecha: ${dato.fecha}
                </a>
            </li>
        `;
    });
    contenedorCalificaciones.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/calificaciones`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarCalificaciones(data))
.catch(err => {
    errorCalificacion.textContent = 'Error: ' + err.message;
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
    errorCalificacion.textContent = 'Error al cargar estudiantes: ' + err.message;
});

// Cargar asignaturas
fetch(`${urlBase}/asignaturas`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => {
    data.forEach(asignatura => {
        const option = document.createElement('option');
        option.value = asignatura.id_asignatura;
        option.textContent = asignatura.nombre;
        selectAsignatura.appendChild(option);
    });
})
.catch(err => {
    errorCalificacion.textContent = 'Error al cargar asignaturas: ' + err.message;
});

// Actualizar Calificación
formCalificacion.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('id_calificacion').value;
    if (!id) {
        errorCalificacion.textContent = 'Selecciona una calificación para actualizar';
        return;
    }
    const data = {
        id_estudiante: parseInt(document.getElementById('id_estudiante').value),
        id_asignatura: parseInt(document.getElementById('id_asignatura').value),
        nota: parseFloat(document.getElementById('nota').value),
        fecha: document.getElementById('fecha').value
    };

    if (data.nota < 0 || data.nota > 10) {
        errorCalificacion.textContent = 'La nota debe estar entre 0 y 10';
        return;
    }

    fetch(`${urlBase}/calificaciones/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formCalificacion.reset();
        document.getElementById('id_calificacion').value = '';
        fetch(`${urlBase}/calificaciones`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
            .then(response => response.json())
            .then(data => cargarCalificaciones(data));
    })
    .catch(err => {
        errorCalificacion.textContent = 'Error: ' + err.message;
    });
});

function editarCalificacion(id, id_estudiante, id_asignatura, nota, fecha) {
    document.getElementById('id_calificacion').value = id;
    document.getElementById('id_estudiante').value = id_estudiante;
    document.getElementById('id_asignatura').value = id_asignatura;
    document.getElementById('nota').value = nota;
    document.getElementById('fecha').value = fecha;
}

document.getElementById('cancelar').addEventListener('click', () => {
    formCalificacion.reset();
    document.getElementById('id_calificacion').value = '';
    errorCalificacion.textContent = '';
});