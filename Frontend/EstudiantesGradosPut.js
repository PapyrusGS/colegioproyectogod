const urlBase = 'http://localhost:4500/api';
const contenedorEstudiantesGrados = document.getElementById('datos-estudiantes-grados');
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

const cargarEstudiantesGrados = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                <a href="#" onclick="editarEstudianteGrado(${dato.id_estudiante_grado}, ${dato.id_estudiante}, ${dato.id_grado}, '${dato.anio_academico}')">
                    ${dato.NombreEstudiante} - ${dato.NombreGrado} (${dato.anio_academico})
                </a>
            </li>
        `;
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

cargarEstudiantes();
cargarGrados();

// Actualizar Relación Estudiante-Grado
formEstudianteGrado.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('id_estudiante_grado').value;
    if (!id) {
        errorEstudianteGrado.textContent = 'Selecciona una relación para actualizar';
        return;
    }
    const data = {
        id_estudiante: document.getElementById('id_estudiante').value,
        id_grado: document.getElementById('id_grado').value,
        anio_academico: document.getElementById('anio_academico').value
    };

    fetch(`${urlBase}/estudiantes-grados/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formEstudianteGrado.reset();
        document.getElementById('id_estudiante_grado').value = '';
        fetch(`${urlBase}/estudiantes-grados`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
            .then(response => response.json())
            .then(data => cargarEstudiantesGrados(data));
    })
    .catch(err => {
        errorEstudianteGrado.textContent = 'Error: ' + err.message;
    });
});

function editarEstudianteGrado(id, id_estudiante, id_grado, anio_academico) {
    document.getElementById('id_estudiante_grado').value = id;
    document.getElementById('id_estudiante').value = id_estudiante;
    document.getElementById('id_grado').value = id_grado;
    document.getElementById('anio_academico').value = anio_academico;
}

document.getElementById('cancelar').addEventListener('click', () => {
    formEstudianteGrado.reset();
    document.getElementById('id_estudiante_grado').value = '';
    errorEstudianteGrado.textContent = '';
});