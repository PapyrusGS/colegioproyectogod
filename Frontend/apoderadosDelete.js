const urlBase = 'http://localhost:4500/api';
const contenedorApoderados = document.getElementById('datos-apoderados');
const contenedorRelaciones = document.getElementById('datos-relaciones');
const contenedorEstudiantesApoderados = document.getElementById('datos-estudiantes-apoderados');
const errorApoderado = document.getElementById('error-apoderado');
const errorRelacion = document.getElementById('error-relacion');
const errorEstudianteApoderado = document.getElementById('error-estudiante-apoderado');

const cargarApoderados = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                ${dato.nombre} ${dato.apellido1} ${dato.apellido2 || ''}
                <p>CI: ${dato.ci} | Contacto: ${dato.contacto} | Dirección: ${dato.direccion}</p>
                <button onclick="eliminarApoderado(${dato.id_apoderado})">Eliminar</button>
            </li>
        `;
    });
    contenedorApoderados.innerHTML = resultado;
};

const cargarRelaciones = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                ${dato.nombre}
                <button onclick="eliminarRelacion(${dato.id_relacion})">Eliminar</button>
            </li>
        `;
    });
    contenedorRelaciones.innerHTML = resultado;
};

const cargarEstudiantesApoderados = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                ${dato.NombreEstudiante} - ${dato.NombreApoderado} (${dato.Relacion})
                <button onclick="eliminarEstudianteApoderado(${dato.id_estudiante_apoderado})">Eliminar</button>
            </li>
        `;
    });
    contenedorEstudiantesApoderados.innerHTML = resultado;
};

// Cargar datos iniciales
fetch(`${urlBase}/apoderados`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarApoderados(data))
.catch(err => {
    errorApoderado.textContent = 'Error: ' + err.message;
});

fetch(`${urlBase}/relaciones`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarRelaciones(data))
.catch(err => {
    errorRelacion.textContent = 'Error: ' + err.message;
});

fetch(`${urlBase}/estudiantes-apoderados`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
})
.then(response => response.json())
.then(data => cargarEstudiantesApoderados(data))
.catch(err => {
    errorEstudianteApoderado.textContent = 'Error: ' + err.message;
});

function eliminarApoderado(id) {
    if (confirm('¿Estás seguro de eliminar este apoderado?')) {
        fetch(`${urlBase}/apoderados/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => {
            alert(data.mensaje);
            fetch(`${urlBase}/apoderados`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
                .then(response => response.json())
                .then(data => cargarApoderados(data));
        })
        .catch(err => {
            errorApoderado.textContent = 'Error: ' + err.message;
        });
    }
}

function eliminarRelacion(id) {
    if (confirm('¿Estás seguro de eliminar esta relación?')) {
        fetch(`${urlBase}/relaciones/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => {
            alert(data.mensaje);
            fetch(`${urlBase}/relaciones`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
                .then(response => response.json())
                .then(data => cargarRelaciones(data));
        })
        .catch(err => {
            errorRelacion.textContent = 'Error: ' + err.message;
        });
    }
}

function eliminarEstudianteApoderado(id) {
    if (confirm('¿Estás seguro de eliminar esta relación estudiante-apoderado?')) {
        fetch(`${urlBase}/estudiantes-apoderados/${id}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => {
            alert(data.mensaje);
            fetch(`${urlBase}/estudiantes-apoderados`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
                .then(response => response.json())
                .then(data => cargarEstudiantesApoderados(data));
        })
        .catch(err => {
            errorEstudianteApoderado.textContent = 'Error: ' + err.message;
        });
    }
}