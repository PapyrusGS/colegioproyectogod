const urlBase = 'http://localhost:4500/api';
const contenedorHorarios = document.getElementById('datos-horarios');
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

const cargarHorarios = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                <a href="#" onclick="editarHorario(${dato.id_horario}, ${dato.id_grado}, ${dato.id_aula}, '${dato.dia}', '${dato.hora_inicio}', '${dato.hora_fin}')">
                    ${dato.NombreGrado} - ${dato.NombreAula} (${dato.dia}, ${dato.hora_inicio} - ${dato.hora_fin})
                </a>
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

cargarGrados();
cargarAulas();

// Actualizar Horario
formHorario.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('id_horario').value;
    if (!id) {
        errorHorario.textContent = 'Selecciona un horario para actualizar';
        return;
    }
    const data = {
        id_grado: document.getElementById('id_grado').value,
        id_aula: document.getElementById('id_aula').value,
        dia: document.getElementById('dia').value,
        hora_inicio: document.getElementById('hora_inicio').value,
        hora_fin: document.getElementById('hora_fin').value
    };

    fetch(`${urlBase}/horarios/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formHorario.reset();
        document.getElementById('id_horario').value = '';
        fetch(`${urlBase}/horarios`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
            .then(response => response.json())
            .then(data => cargarHorarios(data));
    })
    .catch(err => {
        errorHorario.textContent = 'Error: ' + err.message;
    });
});

function editarHorario(id, id_grado, id_aula, dia, hora_inicio, hora_fin) {
    document.getElementById('id_horario').value = id;
    document.getElementById('id_grado').value = id_grado;
    document.getElementById('id_aula').value = id_aula;
    document.getElementById('dia').value = dia;
    document.getElementById('hora_inicio').value = hora_inicio;
    document.getElementById('hora_fin').value = hora_fin;
}

document.getElementById('cancelar').addEventListener('click', () => {
    formHorario.reset();
    document.getElementById('id_horario').value = '';
    errorHorario.textContent = '';
});