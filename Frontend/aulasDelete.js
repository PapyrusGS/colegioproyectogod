const urlBase = 'http://localhost:4500/api';
const contenedorAulas = document.getElementById('datos-aulas');
const errorAula = document.getElementById('error-aula');

const cargarAulas = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                Aula: ${dato.nombre} - Capacidad: ${dato.capacidad}
                <button onclick="eliminarAula(${dato.id_aula})">Eliminar</button>
            </li>
        `;
    });
    contenedorAulas.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/aulas`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarAulas(data))
.catch(err => {
    errorAula.textContent = 'Error: ' + err.message;
});

function eliminarAula(id) {
    if (confirm('¿Estás seguro de eliminar esta aula?')) {
        fetch(`${urlBase}/aulas/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => {
            alert(data.mensaje);
            fetch(`${urlBase}/aulas`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
                .then(response => response.json())
                .then(data => cargarAulas(data));
        })
        .catch(err => {
            errorAula.textContent = 'Error: ' + err.message;
        });
    }
}