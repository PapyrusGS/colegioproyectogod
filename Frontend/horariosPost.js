const urlBase = 'http://localhost:4500/api';
const formHorario = document.getElementById('form-horario');
const errorHorario = document.getElementById('error-horario');

const cargarGrados = () => {
    fetch(`${urlBase}/grados`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
    .then(response => response.json())
    .then(data => {
        const select = document.getElementById('id_grado');
        select.innerHTML = '<option value="">Selecciona un grado</option>';
        data.forEach(grado => {
            select.innerHTML += `<option value="${grado.id_grado}">${grado.nombre} (${grado.nivel})</option>`;
        });
    })
    .catch(err => console.log('Error al cargar grados:', err));
};

const cargarAulas = () => {
    fetch(`${urlBase}/aulas`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
    .then(response => response.json())
    .then(data => {
        const select = document.getElementById('id_aula');
        select.innerHTML = '<option value="">Selecciona un aula</option>';
        data.forEach(aula => {
            select.innerHTML += `<option value="${aula.id_aula}">${aula.nombre} (${aula.ubicacion})</option>`;
        });
    })
    .catch(err => console.log('Error al cargar aulas:', err));
};

// Cargar opciones para los select
cargarGrados();
cargarAulas();

// Crear Horario
formHorario.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
        id_grado: document.getElementById('id_grado').value,
        id_aula: document.getElementById('id_aula').value,
        dia: document.getElementById('dia').value,
        hora_inicio: document.getElementById('hora_inicio').value,
        hora_fin: document.getElementById('hora_fin').value
    };

    fetch(`${urlBase}/horarios`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formHorario.reset();
    })
    .catch(err => {
        errorHorario.textContent = 'Error: ' + err.message;
    });
});