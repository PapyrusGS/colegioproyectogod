const urlBase = 'http://localhost:4500/api';
const contenedorAsignaturasProfesores = document.getElementById('datos-asignaturas-profesores');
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

const cargarAsignaturasProfesores = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                <a href="#" onclick="editarAsignaturaProfesor(${dato.id_asignatura_profesor}, ${dato.id_personal}, ${dato.id_grado}, '${dato.nombre_asignatura}')">
                    ${dato.NombreProfesor} - ${dato.nombre_asignatura} (${dato.NombreGrado})
                </a>
            </li>
        `;
    });
    contenedorAsignaturasProfesores.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/asignaturas-profesores`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarAsignaturasProfesores(data))
.catch(err => {
    errorAsignaturaProfesor.textContent = 'Error: ' + err.message;
});

cargarPersonal();
cargarGrados();

// Actualizar Asignatura-Profesor
formAsignaturaProfesor.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('id_asignatura_profesor').value;
    if (!id) {
        errorAsignaturaProfesor.textContent = 'Selecciona una asignatura-profesor para actualizar';
        return;
    }
    const data = {
        id_personal: document.getElementById('id_personal').value,
        id_grado: document.getElementById('id_grado').value,
        nombre_asignatura: document.getElementById('nombre_asignatura').value
    };

    fetch(`${urlBase}/asignaturas-profesores/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formAsignaturaProfesor.reset();
        document.getElementById('id_asignatura_profesor').value = '';
        fetch(`${urlBase}/asignaturas-profesores`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
            .then(response => response.json())
            .then(data => cargarAsignaturasProfesores(data));
    })
    .catch(err => {
        errorAsignaturaProfesor.textContent = 'Error: ' + err.message;
    });
});

function editarAsignaturaProfesor(id, id_personal, id_grado, nombre_asignatura) {
    document.getElementById('id_asignatura_profesor').value = id;
    document.getElementById('id_personal').value = id_personal;
    document.getElementById('id_grado').value = id_grado;
    document.getElementById('nombre_asignatura').value = nombre_asignatura;
}

document.getElementById('cancelar').addEventListener('click', () => {
    formAsignaturaProfesor.reset();
    document.getElementById('id_asignatura_profesor').value = '';
    errorAsignaturaProfesor.textContent = '';
});