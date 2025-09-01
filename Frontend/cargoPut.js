const urlBase = 'http://localhost:4500/api';
const contenedorCargos = document.getElementById('datos-cargos');
const formCargo = document.getElementById('form-cargo');
const errorCargo = document.getElementById('error-cargo');

const cargarCargos = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                <a href="#" onclick="editarCargo(${dato.id_cargo}, '${dato.nombre}')">
                    Cargo: ${dato.nombre}
                </a>
            </li>
        `;
    });
    contenedorCargos.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/cargos`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarCargos(data))
.catch(err => {
    errorCargo.textContent = 'Error: ' + err.message;
});

// Actualizar Cargo
formCargo.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('id_cargo').value;
    if (!id) {
        errorCargo.textContent = 'Selecciona un cargo para actualizar';
        return;
    }
    const data = {
        nombre: document.getElementById('nombre').value.trim()
    };

    if (!data.nombre) {
        errorCargo.textContent = 'El nombre del cargo es obligatorio';
        return;
    }

    fetch(`${urlBase}/cargos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formCargo.reset();
        document.getElementById('id_cargo').value = '';
        fetch(`${urlBase}/cargos`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
            .then(response => response.json())
            .then(data => cargarCargos(data));
    })
    .catch(err => {
        errorCargo.textContent = 'Error: ' + err.message;
    });
});

function editarCargo(id, nombre) {
    document.getElementById('id_cargo').value = id;
    document.getElementById('nombre').value = nombre;
}

document.getElementById('cancelar').addEventListener('click', () => {
    formCargo.reset();
    document.getElementById('id_cargo').value = '';
    errorCargo.textContent = '';
});