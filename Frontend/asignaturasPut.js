const urlBase = 'http://localhost:4500/api';
const contenedorAsignaturas = document.getElementById('datos-asignaturas');
const formAsignatura = document.getElementById('form-asignatura');
const errorAsignatura = document.getElementById('error-asignatura');

const cargarAsignaturas = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                <a href="#" onclick="editarAsignatura(${dato.id_asignatura}, '${dato.nombre}', '${dato.descripcion || ''}')">
                    ${dato.nombre} ${dato.descripcion ? '- ' + dato.descripcion : ''}
                </a>
            </li>
        `;
    });
    contenedorAsignaturas.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/asignaturas`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarAsignaturas(data))
.catch(err => {
    errorAsignatura.textContent = 'Error: ' + err.message;
});

// Actualizar Asignatura
formAsignatura.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('id_asignatura').value;
    if (!id) {
        errorAsignatura.textContent = 'Selecciona una asignatura para actualizar';
        return;
    }
    const data = {
        nombre: document.getElementById('nombre').value,
        descripcion: document.getElementById('descripcion').value
    };

    fetch(`${urlBase}/asignaturas/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formAsignatura.reset();
        document.getElementById('id_asignatura').value = '';
        fetch(`${urlBase}/asignaturas`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
            .then(response => response.json())
            .then(data => cargarAsignaturas(data));
    })
    .catch(err => {
        errorAsignatura.textContent = 'Error: ' + err.message;
    });
});

function editarAsignatura(id, nombre, descripcion) {
    document.getElementById('id_asignatura').value = id;
    document.getElementById('nombre').value = nombre;
    document.getElementById('descripcion').value = descripcion;
}

document.getElementById('cancelar').addEventListener('click', () => {
    formAsignatura.reset();
    document.getElementById('id_asignatura').value = '';
    errorAsignatura.textContent = '';
});