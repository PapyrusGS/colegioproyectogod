const urlBase = 'http://localhost:4500/api';
const contenedorGrados = document.getElementById('datos-grados');
const errorGrado = document.getElementById('error-grado');

const cargarGrados = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `<li>${dato.nombre} (${dato.nivel})</li>`;
    });
    contenedorGrados.innerHTML = resultado;
};

fetch(`${urlBase}/grados`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarGrados(data))
.catch(err => {
    errorGrado.textContent = 'Error: ' + err.message;
});