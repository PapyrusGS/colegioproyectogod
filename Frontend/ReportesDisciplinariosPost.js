const urlBase = 'http://localhost:4500/api';
const formReporte = document.getElementById('form-reporte');
const errorReporte = document.getElementById('error-reporte');
const selectEstudiante = document.getElementById('id_estudiante');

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

// Crear Reporte Disciplinario
formReporte.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
        id_estudiante: parseInt(document.getElementById('id_estudiante').value),
        descripcion: document.getElementById('descripcion').value,
        fecha: document.getElementById('fecha').value,
        tipo_sancion: document.getElementById('tipo_sancion').value || null
    };

    fetch(`${urlBase}/reportes-disciplinarios`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formReporte.reset();
    })
    .catch(err => {
        errorReporte.textContent = 'Error: ' + err.message;
    });
});