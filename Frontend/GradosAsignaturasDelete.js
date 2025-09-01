const urlBase = 'http://localhost:4500/api';
const contenedorGradosAsignaturas = document.getElementById('datos-grados-asignaturas');
const errorGradoAsignatura = document.getElementById('error-grado-asignatura');

const cargarGradosAsignaturas = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                Grado: ${dato.NombreGrado} - Asignatura: ${dato.NombreAsignatura}
                <button onclick="eliminarGradoAsignatura(${dato.id_grado_asignatura})">Eliminar</button>
            </li>
        `;
    });
    contenedorGradosAsignaturas.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/grados-asignaturas`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarGradosAsignaturas(data))
.catch(err => {
    errorGradoAsignatura.textContent = 'Error: ' + err.message;
});

function eliminarGradoAsignatura(id) {
    if (confirm('¿Estás seguro de eliminar esta relación grado-asignatura?')) {
        fetch(`${urlBase}/grados-asignaturas/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => {
            alert(data.mensaje);
            fetch(`${urlBase}/grados-asignaturas`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
                .then(response => response.json())
                .then(data => cargarGradosAsignaturas(data));
        })
        .catch(err => {
            errorGradoAsignatura.textContent = 'Error: ' + err.message;
        });
    }
}