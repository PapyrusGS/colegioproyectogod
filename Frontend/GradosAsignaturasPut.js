const urlBase = 'http://localhost:4500/api';
const contenedorGradosAsignaturas = document.getElementById('datos-grados-asignaturas');
const formGradoAsignatura = document.getElementById('form-grado-asignatura');
const errorGradoAsignatura = document.getElementById('error-grado-asignatura');
const selectGrado = document.getElementById('id_grado');
const selectAsignatura = document.getElementById('id_asignatura');

const cargarGradosAsignaturas = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                <a href="#" onclick="editarGradoAsignatura(${dato.id_grado_asignatura}, ${dato.id_grado}, ${dato.id_asignatura})">
                    Grado: ${dato.NombreGrado} - Asignatura: ${dato.NombreAsignatura}
                </a>
            </li>
        `;
    });
    contenedorGradosAsignaturas.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/grados-asignaturas`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarGradosAsignaturas(data))
.catch(err => {
    errorGradoAsignatura.textContent = 'Error: ' + err.message;
});

// Cargar grados
fetch(`${urlBase}/grados`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => {
    data.forEach(grado => {
        const option = document.createElement('option');
        option.value = grado.id_grado;
        option.textContent = grado.nombre;
        selectGrado.appendChild(option);
    });
})
.catch(err => {
    errorGradoAsignatura.textContent = 'Error al cargar grados: ' + err.message;
});

// Cargar asignaturas
fetch(`${urlBase}/asignaturas`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => {
    data.forEach(asignatura => {
        const option = document.createElement('option');
        option.value = asignatura.id_asignatura;
        option.textContent = asignatura.nombre;
        selectAsignatura.appendChild(option);
    });
})
.catch(err => {
    errorGradoAsignatura.textContent = 'Error al cargar asignaturas: ' + err.message;
});

// Actualizar Grado-Asignatura
formGradoAsignatura.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('id_grado_asignatura').value;
    if (!id) {
        errorGradoAsignatura.textContent = 'Selecciona un grado-asignatura para actualizar';
        return;
    }
    const data = {
        id_grado: parseInt(document.getElementById('id_grado').value),
        id_asignatura: parseInt(document.getElementById('id_asignatura').value)
    };

    fetch(`${urlBase}/grados-asignaturas/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formGradoAsignatura.reset();
        document.getElementById('id_grado_asignatura').value = '';
        fetch(`${urlBase}/grados-asignaturas`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
            .then(response => response.json())
            .then(data => cargarGradosAsignaturas(data));
    })
    .catch(err => {
        errorGradoAsignatura.textContent = 'Error: ' + err.message;
    });
});

function editarGradoAsignatura(id, id_grado, id_asignatura) {
    document.getElementById('id_grado_asignatura').value = id;
    document.getElementById('id_grado').value = id_grado;
    document.getElementById('id_asignatura').value = id_asignatura;
}

document.getElementById('cancelar').addEventListener('click', () => {
    formGradoAsignatura.reset();
    document.getElementById('id_grado_asignatura').value = '';
    errorGradoAsignatura.textContent = '';
});