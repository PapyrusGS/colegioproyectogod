const urlBase = 'http://localhost:4500/api';
const contenedorCargos = document.getElementById('datos-cargos');
const errorCargo = document.getElementById('error-cargo');

const cargarCargos = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                Cargo: ${dato.nombre}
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