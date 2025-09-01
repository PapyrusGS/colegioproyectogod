const urlBase = 'http://localhost:4500/api';
const contenedorHorarios = document.getElementById('datos-horarios');
const errorHorario = document.getElementById('error-horario');

const cargarHorarios = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                ${dato.NombreGrado} - ${dato.NombreAula} (${dato.dia}, ${dato.hora_inicio} - ${dato.hora_fin})
                <button onclick="eliminarHorario(${dato.id_horario})">Eliminar</button>
            </li>
        `;
    });
    contenedorHorarios.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/horarios`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarHorarios(data))
.catch(err => {
    errorHorario.textContent = 'Error: ' + err.message;
});

function eliminarHorario(id) {
    if (confirm('¿Estás seguro de eliminar este horario?')) {
        fetch(`${urlBase}/horarios/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => {
            alert(data.mensaje);
            fetch(`${urlBase}/horarios`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
                .then(response => response.json())
                .then(data => cargarHorarios(data));
        })
        .catch(err => {
            errorHorario.textContent = 'Error: ' + err.message;
        });
    }
}