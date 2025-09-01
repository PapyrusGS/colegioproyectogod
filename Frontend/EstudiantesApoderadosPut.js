const urlBase = 'http://localhost:4500/api';
const contenedorEstudiantesApoderados = document.getElementById('datos-estudiantes-apoderados');
const formEstudianteApoderado = document.getElementById('form-estudiante-apoderado');
const errorEstudianteApoderado = document.getElementById('error-estudiante-apoderado');

const cargarEstudiantesApoderados = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                <a href="#" onclick="editarEstudianteApoderado(${dato.id_estudiante_apoderado}, ${dato.id_estudiante}, ${dato.id_apoderado}, ${dato.id_relacion})">
                    ${dato.NombreEstudiante} - ${dato.NombreApoderado} (${dato.Relacion})
                </a>
            </li>
        `;
    });
    contenedorEstudiantesApoderados.innerHTML = resultado;
};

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

// Cargar datos iniciales
fetch(`${urlBase}/estudiantes-apoderados`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarEstudiantesApoderados(data))
.catch(err => {
    errorEstudianteApoderado.textContent = 'Error: ' + err.message;
});

cargarEstudiantes();
cargarApoderados();
cargarRelaciones();

// Actualizar Relación Estudiante-Apoderado
formEstudianteApoderado.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('id_estudiante_apoderado').value;
    if (!id) {
        errorEstudianteApoderado.textContent = 'Selecciona una relación estudiante-apoderado para actualizar';
        return;
    }
    const data = {
        id_estudiante: document.getElementById('id_estudiante').value,
        id_apoderado: document.getElementById('id_apoderado').value,
        id_relacion: document.getElementById('id_relacion').value
    };

    fetch(`${urlBase}/estudiantes-apoderados/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formEstudianteApoderado.reset();
        document.getElementById('id_estudiante_apoderado').value = '';
        fetch(`${urlBase}/estudiantes-apoderados`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
            .then(response => response.json())
            .then(data => cargarEstudiantesApoderados(data));
    })
    .catch(err => {
        errorEstudianteApoderado.textContent = 'Error: ' + err.message;
    });
});

function editarEstudianteApoderado(id, id_estudiante, id_apoderado, id_relacion) {
    document.getElementById('id_estudiante_apoderado').value = id;
    document.getElementById('id_estudiante').value = id_estudiante;
    document.getElementById('id_apoderado').value = id_apoderado;
    document.getElementById('id_relacion').value = id_relacion;
}

document.getElementById('cancelar').addEventListener('click', () => {
    formEstudianteApoderado.reset();
    document.getElementById('id_estudiante_apoderado').value = '';
    errorEstudianteApoderado.textContent = '';
});