const urlBase = 'http://localhost:4500/api';
const contenedorReportes = document.getElementById('datos-reportes');
const errorReporte = document.getElementById('error-reporte');

const cargarReportes = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                Estudiante: ${dato.NombreEstudiante} - Descripción: ${dato.descripcion} - Fecha: ${dato.fecha} ${dato.tipo_sancion ? '- Sanción: ' + dato.tipo_sancion : ''}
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