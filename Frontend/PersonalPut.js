const urlBase = 'http://localhost:4500/api';
const formPersonal = document.getElementById('form-personal');
const idCargoSelect = document.getElementById('id_cargo');
const errorPersonal = document.getElementById('error-personal');

function cargarCargos() {
    fetch(`${urlBase}/cargos`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
    .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        return response.json();
    })
    .then(data => {
        data.forEach(cargo => {
            const option = document.createElement('option');
            option.value = cargo.id_cargo;
            option.textContent = cargo.nombre;
            idCargoSelect.appendChild(option);
        });
    })
    .catch(err => console.error('Error al cargar cargos:', err));
}

formPersonal.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('id_personal').value;
    const data = {
        id_cargo: document.getElementById('id_cargo').value,
        nombre: document.getElementById('nombre').value.trim(),
        apellido1: document.getElementById('apellido1').value.trim(),
        apellido2: document.getElementById('apellido2').value.trim(),
        ci: document.getElementById('ci').value.trim(),
        turno: document.getElementById('turno').value.trim(),
        correo: document.getElementById('correo').value.trim(),
        clave: document.getElementById('clave').value.trim(),
        contacto: document.getElementById('contacto').value.trim(),
        genero: document.getElementById('genero').value
    };
    console.log('Datos enviados:', { id, ...data });
    if (!data.id_cargo || !data.nombre || !data.apellido1 || !data.ci || !data.turno || !data.correo || !data.clave || !data.contacto || !data.genero) {
        errorPersonal.textContent = 'Todos los campos obligatorios deben estar completos';
        return;
    }
    fetch(`${urlBase}/personal/${id}`, {
        method: 'PUT',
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
        formPersonal.reset();
        errorPersonal.textContent = '';
    })
    .catch(err => {
        console.error('Error en fetch:', err);
        errorPersonal.textContent = 'Error: ' + err.message;
    });
});

cargarCargos();