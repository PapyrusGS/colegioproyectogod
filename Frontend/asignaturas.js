const urlBase = 'http://localhost:4500/api';
const contenedorAsignaturas = document.getElementById('datos-asignaturas');
const errorAsignatura = document.getElementById('error-asignatura');

const cargarAsignaturas = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                ${dato.nombre} ${dato.descripcion ? '- ' + dato.descripcion : ''}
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