const urlBase = 'http://localhost:4500/api';
const contenedorAsignaturasProfesores = document.getElementById('datos-asignaturas-profesores');
const errorAsignaturaProfesor = document.getElementById('error-asignatura-profesor');

const cargarAsignaturasProfesores = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                ${dato.NombreProfesor} - ${dato.nombre_asignatura} (${dato.NombreGrado})
                <button onclick="eliminarAsignaturaProfesor(${dato.id_asignatura_profesor})">Eliminar</button>
            </li>
        `;
    });
    contenedorAsignaturasProfesores.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/asignaturas-profesores`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarAsignaturasProfesores(data))
.catch(err => {
    errorAsignaturaProfesor.textContent = 'Error: ' + err.message;
});

function eliminarAsignaturaProfesor(id) {
    if (confirm('¿Estás seguro de eliminar esta asignatura-profesor?')) {
        fetch(`${urlBase}/asignaturas-profesores/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => {
            alert(data.mensaje);
            fetch(`${urlBase}/asignaturas-profesores`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
                .then(response => response.json())
                .then(data => cargarAsignaturasProfesores(data));
        })
        .catch(err => {
            errorAsignaturaProfesor.textContent = 'Error: ' + err.message;
        });
    }
}