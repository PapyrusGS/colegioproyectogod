const urlBase = 'http://localhost:4500/api';
const contenedorGrados = document.getElementById('datos-grados');
const errorGrado = document.getElementById('error-grado');

const cargarGrados = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                ${dato.nombre} (${dato.nivel})
                <button onclick="eliminarGrado(${dato.id_grado})">Eliminar</button>
            </li>
        `;
    });
    contenedorGrados.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/grados`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarGrados(data))
.catch(err => {
    errorGrado.textContent = 'Error: ' + err.message;
});

function eliminarGrado(id) {
    if (confirm('¿Estás seguro de eliminar este grado?')) {
        fetch(`${urlBase}/grados/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => {
            alert(data.mensaje);
            fetch(`${urlBase}/grados`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
                .then(response => response.json())
                .then(data => cargarGrados(data));
        })
        .catch(err => {
            errorGrado.textContent = 'Error: ' + err.message;
        });
    }
}