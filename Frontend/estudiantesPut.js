const urlBase = 'http://localhost:4500/api';
const contenedorEstudiantes = document.getElementById('datos-estudiantes');
const formEstudiante = document.getElementById('form-estudiante');
const errorEstudiante = document.getElementById('error-estudiante');

const cargarEstudiantes = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                <a href="#" onclick="editarEstudiante(${dato.id_estudiante}, '${dato.nombre}', '${dato.apellido1}', '${dato.apellido2 || ''}', '${dato.fecha_nacimiento}', '${dato.correo || ''}', '${dato.direccion}', '${dato.ci}', '${dato.contacto}')">
                    ${dato.nombre} ${dato.apellido1} ${dato.apellido2 || ''} - CI: ${dato.ci}
                </a>
            </li>
        `;
    });
    contenedorEstudiantes.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/estudiantes`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarEstudiantes(data))
.catch(err => {
    errorEstudiante.textContent = 'Error: ' + err.message;
});

// Actualizar Estudiante
formEstudiante.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('id_estudiante').value;
    if (!id) {
        errorEstudiante.textContent = 'Selecciona un estudiante para actualizar';
        return;
    }
    const data = {
        nombre: document.getElementById('nombre').value,
        apellido1: document.getElementById('apellido1').value,
        apellido2: document.getElementById('apellido2').value,
        fecha_nacimiento: document.getElementById('fecha_nacimiento').value,
        correo: document.getElementById('correo').value,
        direccion: document.getElementById('direccion').value,
        ci: document.getElementById('ci').value,
        contacto: document.getElementById('contacto').value
    };

    fetch(`${urlBase}/estudiantes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formEstudiante.reset();
        document.getElementById('id_estudiante').value = '';
        fetch(`${urlBase}/estudiantes`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
            .then(response => response.json())
            .then(data => cargarEstudiantes(data));
    })
    .catch(err => {
        errorEstudiante.textContent = 'Error: ' + err.message;
    });
});

function editarEstudiante(id, nombre, apellido1, apellido2, fecha_nacimiento, correo, direccion, ci, contacto) {
    document.getElementById('id_estudiante').value = id;
    document.getElementById('nombre').value = nombre;
    document.getElementById('apellido1').value = apellido1;
    document.getElementById('apellido2').value = apellido2;
    document.getElementById('fecha_nacimiento').value = fecha_nacimiento;
    document.getElementById('correo').value = correo;
    document.getElementById('direccion').value = direccion;
    document.getElementById('ci').value = ci;
    document.getElementById('contacto').value = contacto;
}

document.getElementById('cancelar').addEventListener('click', () => {
    formEstudiante.reset();
    document.getElementById('id_estudiante').value = '';
    errorEstudiante.textContent = '';
});