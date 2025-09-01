const urlBase = 'http://localhost:4500/api';
const contenedorReportes = document.getElementById('datos-reportes');
const errorReporte = document.getElementById('error-reporte');

const cargarReportes = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                Estudiante: ${dato.NombreEstudiante} - Descripción: ${dato.descripcion} - Fecha: ${dato.fecha} ${dato.tipo_sancion ? '- Sanción: ' + dato.tipo_sancion : ''}
                <button onclick="eliminarReporte(${dato.id_reporte})">Eliminar</button>
            </li>
        `;
    });
    contenedorReportes.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/reportes-disciplinarios`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarReportes(data))
.catch(err => {
    errorReporte.textContent = 'Error: ' + err.message;
});

function eliminarReporte(id) {
    if (confirm('¿Estás seguro de eliminar este reporte disciplinario?')) {
        fetch(`${urlBase}/reportes-disciplinarios/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => {
            alert(data.mensaje);
            fetch(`${urlBase}/reportes-disciplinarios`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
                .then(response => response.json())
                .then(data => cargarReportes(data));
        })
        .catch(err => {
            errorReporte.textContent = 'Error: ' + err.message;
        });
    }
}