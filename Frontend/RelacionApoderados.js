const urlBase = 'http://localhost:4500/api';
const contenedorRelaciones = document.getElementById('datos-relaciones');
const errorRelacion = document.getElementById('error-relacion');

const cargarRelaciones = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `<li>${dato.nombre}</li>`;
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