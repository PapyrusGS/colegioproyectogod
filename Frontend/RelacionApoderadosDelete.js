const urlBase = 'http://localhost:4500/api';
const contenedorRelaciones = document.getElementById('datos-relaciones');
const errorRelacion = document.getElementById('error-relacion');

const cargarRelaciones = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                ${dato.nombre}
                <button onclick="eliminarRelacion(${dato.id_relacion})">Eliminar</button>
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

function eliminarRelacion(id) {
    if (confirm('¿Estás seguro de eliminar esta relación?')) {
        fetch(`${urlBase}/relaciones/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => {
            alert(data.mensaje);
            fetch(`${urlBase}/relaciones`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
                .then(response => response.json())
                .then(data => cargarRelaciones(data));
        })
        .catch(err => {
            errorRelacion.textContent = 'Error: ' + err.message;
        });
    }
}