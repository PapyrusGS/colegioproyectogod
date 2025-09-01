const urlBase = 'http://localhost:4500/api';
const contenedorRelaciones = document.getElementById('datos-relaciones');
const formRelacion = document.getElementById('form-relacion');
const errorRelacion = document.getElementById('error-relacion');

const cargarRelaciones = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                <a href="#" onclick="editarRelacion(${dato.id_relacion}, '${dato.nombre}')">
                    ${dato.nombre}
                </a>
            </li>
        `;
    });
    contenedorRelaciones.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/relaciones`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarRelaciones(data))
.catch(err => {
    errorRelacion.textContent = 'Error: ' + err.message;
});

// Actualizar Relación
formRelacion.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('id_relacion').value;
    if (!id) {
        errorRelacion.textContent = 'Selecciona una relación para actualizar';
        return;
    }
    const data = { nombre: document.getElementById('nombre-relacion').value };

    fetch(`${urlBase}/relaciones/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formRelacion.reset();
        document.getElementById('id_relacion').value = '';
        fetch(`${urlBase}/relaciones`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
            .then(response => response.json())
            .then(data => cargarRelaciones(data));
    })
    .catch(err => {
        errorRelacion.textContent = 'Error: ' + err.message;
    });
});

function editarRelacion(id, nombre) {
    document.getElementById('id_relacion').value = id;
    document.getElementById('nombre-relacion').value = nombre;
}

document.getElementById('cancelar').addEventListener('click', () => {
    formRelacion.reset();
    document.getElementById('id_relacion').value = '';
    errorRelacion.textContent = '';
});