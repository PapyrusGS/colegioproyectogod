const urlBase = 'http://localhost:4500/api';
const contenedorPersonal = document.getElementById('datos-personal');
const errorPersonal = document.getElementById('error-personal');

const cargarPersonal = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                Nombre: ${dato.nombre} ${dato.apellido1} ${dato.apellido2 || ''} - Cargo: ${dato.NombreCargo} - Teléfono: ${dato.telefono} - Email: ${dato.email}
                <button onclick="eliminarPersonal(${dato.id_personal})">Eliminar</button>
            </li>
        `;
    });
    contenedorPersonal.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/personal`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarPersonal(data))
.catch(err => {
    errorPersonal.textContent = 'Error: ' + err.message;
});

function eliminarPersonal(id) {
    if (confirm('¿Estás seguro de eliminar este personal?')) {
        fetch(`${urlBase}/personal/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => {
            alert(data.mensaje);
            fetch(`${urlBase}/personal`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
                .then(response => response.json())
                .then(data => cargarPersonal(data));
        })
        .catch(err => {
            errorPersonal.textContent = 'Error: ' + err.message;
        });
    }
}