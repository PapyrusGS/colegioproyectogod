const urlBase = 'http://localhost:4500/api';
const formGrado = document.getElementById('form-grado');
const errorGrado = document.getElementById('error-grado');

formGrado.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
        nombre: document.getElementById('nombre').value,
        nivel: document.getElementById('nivel').value
    };

    fetch(`${urlBase}/grados`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formGrado.reset();
    })
    .catch(err => {
        errorGrado.textContent = 'Error: ' + err.message;
    });
});