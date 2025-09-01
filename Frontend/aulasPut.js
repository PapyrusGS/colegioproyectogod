const urlBase = 'http://localhost:4500/api';
const contenedorAulas = document.getElementById('datos-aulas');
const formAula = document.getElementById('form-aula');
const errorAula = document.getElementById('error-aula');

const cargarAulas = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                <a href="#" onclick="editarAula(${dato.id_aula}, '${dato.nombre}', ${dato.capacidad})">
                    Aula: ${dato.nombre} - Capacidad: ${dato.capacidad}
                </a>
            </li>
        `;
    });
    contenedorAulas.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/aulas`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarAulas(data))
.catch(err => {
    errorAula.textContent = 'Error: ' + err.message;
});

// Actualizar Aula
formAula.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('id_aula').value;
    if (!id) {
        errorAula.textContent = 'Selecciona un aula para actualizar';
        return;
    }
    const data = {
        nombre: document.getElementById('nombre').value.trim(),
        capacidad: parseInt(document.getElementById('capacidad').value)
    };

    if (!data.nombre || !data.capacidad) {
        errorAula.textContent = 'El nombre y la capacidad son obligatorios';
        return;
    }

    if (data.capacidad <= 0) {
        errorAula.textContent = 'La capacidad debe ser mayor que 0';
        return;
    }

    fetch(`${urlBase}/aulas/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formAula.reset();
        document.getElementById('id_aula').value = '';
        fetch(`${urlBase}/aulas`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
            .then(response => response.json())
            .then(data => cargarAulas(data));
    })
    .catch(err => {
        errorAula.textContent = 'Error: ' + err.message;
    });
});

function editarAula(id, nombre, capacidad) {
    document.getElementById('id_aula').value = id;
    document.getElementById('nombre').value = nombre;
    document.getElementById('capacidad').value = capacidad;
}

document.getElementById('cancelar').addEventListener('click', () => {
    formAula.reset();
    document.getElementById('id_aula').value = '';
    errorAula.textContent = '';
});