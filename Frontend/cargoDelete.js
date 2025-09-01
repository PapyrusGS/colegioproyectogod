const urlBase = 'http://localhost:4500/api';
const contenedorCargos = document.getElementById('datos-cargos');
const errorCargo = document.getElementById('error-cargo');

const cargarCargos = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                Cargo: ${dato.nombre}
                <button onclick="eliminarCargo(${dato.id_cargo})">Eliminar</button>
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

function eliminarCargo(id) {
    if (confirm('¿Estás seguro de eliminar este cargo?')) {
        fetch(`${urlBase}/cargos/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => {
            alert(data.mensaje);
            fetch(`${urlBase}/cargos`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
                .then(response => response.json())
                .then(data => cargarCargos(data));
        })
        .catch(err => {
            errorCargo.textContent = 'Error: ' + err.message;
        });
    }
}