const urlBase = 'http://localhost:4500/api';
const contenedorAsignaturas = document.getElementById('datos-asignaturas');
const errorAsignatura = document.getElementById('error-asignatura');

const cargarAsignaturas = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                ${dato.nombre} ${dato.descripcion ? '- ' + dato.descripcion : ''}
                <button onclick="eliminarAsignatura(${dato.id_asignatura})">Eliminar</button>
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

function eliminarAsignatura(id) {
    if (confirm('¿Estás seguro de eliminar esta asignatura?')) {
        fetch(`${urlBase}/asignaturas/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => {
            alert(data.mensaje);
            fetch(`${urlBase}/asignaturas`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
                .then(response => response.json())
                .then(data => cargarAsignaturas(data));
        })
        .catch(err => {
            errorAsignatura.textContent = 'Error: ' + err.message;
        });
    }
}