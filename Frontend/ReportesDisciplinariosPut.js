const urlBase = 'http://localhost:4500/api';
const contenedorReportes = document.getElementById('datos-reportes');
const formReporte = document.getElementById('form-reporte');
const errorReporte = document.getElementById('error-reporte');
const selectEstudiante = document.getElementById('id_estudiante');

const cargarReportes = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                <a href="#" onclick="editarReporte(${dato.id_reporte}, ${dato.id_estudiante}, '${dato.descripcion}', '${dato.fecha}', '${dato.tipo_sancion || ''}')">
                    Estudiante: ${dato.NombreEstudiante} - Descripción: ${dato.descripcion} - Fecha: ${dato.fecha} ${dato.tipo_sancion ? '- Sanción: ' + dato.tipo_sancion : ''}
                </a>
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

// Cargar estudiantes
fetch(`${urlBase}/estudiantes`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => {
    data.forEach(estudiante => {
        const option = document.createElement('option');
        option.value = estudiante.id_estudiante;
        option.textContent = `${estudiante.nombre} ${estudiante.apellido1}`;
        selectEstudiante.appendChild(option);
    });
})
.catch(err => {
    errorReporte.textContent = 'Error al cargar estudiantes: ' + err.message;
});

// Actualizar Reporte Disciplinario
formReporte.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('id_reporte').value;
    if (!id) {
        errorReporte.textContent = 'Selecciona un reporte para actualizar';
        return;
    }
    const data = {
        id_estudiante: parseInt(document.getElementById('id_estudiante').value),
        descripcion: document.getElementById('descripcion').value,
        fecha: document.getElementById('fecha').value,
        tipo_sancion: document.getElementById('tipo_sancion').value || null
    };

    fetch(`${urlBase}/reportes-disciplinarios/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formReporte.reset();
        document.getElementById('id_reporte').value = '';
        fetch(`${urlBase}/reportes-disciplinarios`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
            .then(response => response.json())
            .then(data => cargarReportes(data));
    })
    .catch(err => {
        errorReporte.textContent = 'Error: ' + err.message;
    });
});

function editarReporte(id, id_estudiante, descripcion, fecha, tipo_sancion) {
    document.getElementById('id_reporte').value = id;
    document.getElementById('id_estudiante').value = id_estudiante;
    document.getElementById('descripcion').value = descripcion;
    document.getElementById('fecha').value = fecha;
    document.getElementById('tipo_sancion').value = tipo_sancion;
}

document.getElementById('cancelar').addEventListener('click', () => {
    formReporte.reset();
    document.getElementById('id_reporte').value = '';
    errorReporte.textContent = '';
});