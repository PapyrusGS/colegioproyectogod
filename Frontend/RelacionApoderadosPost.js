const urlBase = 'http://localhost:4500/api';
const formRelacion = document.getElementById('form-relacion');
const errorRelacion = document.getElementById('error-relacion');

// Crear Relación
formRelacion.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = { nombre: document.getElementById('nombre-relacion').value };

    fetch(`${urlBase}/relaciones`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formRelacion.reset();
    })
    .catch(err => {
        errorRelacion.textContent = 'Error: ' + err.message;
    });
});