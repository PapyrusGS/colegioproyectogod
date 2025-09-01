const urlBase = 'http://localhost:4500/api';
const formCargo = document.getElementById('form-cargo');
const errorCargo = document.getElementById('error-cargo');

formCargo.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
        nombre: document.getElementById('nombre').value.trim(),
        sueldo_base: parseInt(document.getElementById('sueldo_base').value)
    };
    console.log('Datos enviados:', data);
    if (!data.nombre || !data.sueldo_base) {
        errorCargo.textContent = 'El nombre y el sueldo base son obligatorios';
        return;
    }
    if (data.sueldo_base <= 0) {
        errorCargo.textContent = 'El sueldo base debe ser mayor que 0';
        return;
    }
    fetch(`${urlBase}/cargos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => {
        console.log('Respuesta del servidor:', response.status, response.statusText);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        return response.json();
    })
    .then(data => {
        console.log('Respuesta JSON:', data);
        alert(data.mensaje);
        formCargo.reset();
        errorCargo.textContent = '';
    })
    .catch(err => {
        console.error('Error en fetch:', err);
        errorCargo.textContent = 'Error: ' + err.message;
    });
});