const urlBase = 'http://localhost:4500/api';
const formEstudiante = document.getElementById('form-estudiante');
const errorEstudiante = document.getElementById('error-estudiante');

// Crear Estudiante
formEstudiante.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
        nombre: document.getElementById('nombre').value,
        apellido1: document.getElementById('apellido1').value,
        apellido2: document.getElementById('apellido2').value,
        fecha_nacimiento: document.getElementById('fecha_nacimiento').value,
        correo: document.getElementById('correo').value,
        direccion: document.getElementById('direccion').value,
        ci: document.getElementById('ci').value,
        contacto: document.getElementById('contacto').value
    };

    fetch(`${urlBase}/estudiantes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formEstudiante.reset();
    })
    .catch(err => {
        errorEstudiante.textContent = 'Error: ' + err.message;
    });
});