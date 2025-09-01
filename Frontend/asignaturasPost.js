const urlBase = 'http://localhost:4500/api';
const formAsignatura = document.getElementById('form-asignatura');
const errorAsignatura = document.getElementById('error-asignatura');

formAsignatura.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
        nombre: document.getElementById('nombre').value,
        descripcion: document.getElementById('descripcion').value
    };

    fetch(`${urlBase}/asignaturas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formAsignatura.reset();
    })
    .catch(err => {
        errorAsignatura.textContent = 'Error: ' + err.message;
    });
});