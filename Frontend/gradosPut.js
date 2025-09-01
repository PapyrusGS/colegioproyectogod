const urlBase = 'http://localhost:4500/api';
const contenedorGrados = document.getElementById('datos-grados');
const formGrado = document.getElementById('form-grado');
const errorGrado = document.getElementById('error-grado');

const cargarGrados = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                <a href="#" onclick="editarGrado(${dato.id_grado}, '${dato.nombre}', '${dato.nivel}')">
                    ${dato.nombre} (${dato.nivel})
                </a>
            </li>
        `;
    });
    contenedorGrados.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/grados`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarGrados(data))
.catch(err => {
    errorGrado.textContent = 'Error: ' + err.message;
});

// Actualizar Grado
formGrado.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('id_grado').value;
    if (!id) {
        errorGrado.textContent = 'Selecciona un grado para actualizar';
        return;
    }
    const data = {
        nombre: document.getElementById('nombre').value,
        nivel: document.getElementById('nivel').value
    };

    fetch(`${urlBase}/grados/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formGrado.reset();
        document.getElementById('id_grado').value = '';
        fetch(`${urlBase}/grados`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
            .then(response => response.json())
            .then(data => cargarGrados(data));
    })
    .catch(err => {
        errorGrado.textContent = 'Error: ' + err.message;
    });
});

function editarGrado(id, nombre, nivel) {
    document.getElementById('id_grado').value = id;
    document.getElementById('nombre').value = nombre;
    document.getElementById('nivel').value = nivel;
}

document.getElementById('cancelar').addEventListener('click', () => {
    formGrado.reset();
    document.getElementById('id_grado').value = '';
    errorGrado.textContent = '';
});