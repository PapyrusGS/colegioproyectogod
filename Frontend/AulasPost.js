const urlBase = 'http://localhost:4500/api';
const formAula = document.getElementById('form-aula');
const errorAula = document.getElementById('error-aula');

formAula.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
        nombre: document.getElementById('nombre').value.trim(),
        ubicacion: document.getElementById('ubicacion').value.trim(),
        capacidad: parseInt(document.getElementById('capacidad').value),
        es_laboratorio: parseInt(document.getElementById('es_laboratorio').value)
    };
    console.log('Datos enviados:', data);
    if (!data.nombre || !data.ubicacion || !data.capacidad || data.es_laboratorio === '') {
        errorAula.textContent = 'Todos los campos son obligatorios';
        return;
    }
    if (data.capacidad <= 0) {
        errorAula.textContent = 'La capacidad debe ser mayor que 0';
        return;
    }
    fetch(`${urlBase}/aulas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => {
        console.log('Respuesta del servidor:', response.status, response.statusText);
        if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        return response.json();
    })
    .then(data => {
        console.log('Respuesta JSON:', data);
        alert(data.mensaje);
        formAula.reset();
        errorAula.textContent = '';
    })
    .catch(err => {
        console.error('Error en fetch:', err);
        errorAula.textContent = 'Error: ' + err.message;
    });
});