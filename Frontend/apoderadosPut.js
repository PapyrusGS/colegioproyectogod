const urlBase = 'http://localhost:4500/api';
const contenedorApoderados = document.getElementById('datos-apoderados');
const contenedorRelaciones = document.getElementById('datos-relaciones');
const contenedorEstudiantesApoderados = document.getElementById('datos-estudiantes-apoderados');
const formApoderado = document.getElementById('form-apoderado');
const formRelacion = document.getElementById('form-relacion');
const formEstudianteApoderado = document.getElementById('form-estudiante-apoderado');
const errorApoderado = document.getElementById('error-apoderado');
const errorRelacion = document.getElementById('error-relacion');
const errorEstudianteApoderado = document.getElementById('error-estudiante-apoderado');

const cargarApoderados = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                <a href="#" onclick="editarApoderado(${dato.id_apoderado}, '${dato.nombre}', '${dato.apellido1}', '${dato.apellido2 || ''}', '${dato.correo || ''}', '${dato.direccion}', '${dato.ci}', '${dato.contacto}')">
                    ${dato.nombre} ${dato.apellido1} ${dato.apellido2 || ''}
                </a>
                <p>CI: ${dato.ci} | Contacto: ${dato.contacto} | Dirección: ${dato.direccion}</p>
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
                <a href="#" onclick="editarRelacion(${dato.id_relacion}, '${dato.nombre}')">
                    ${dato.nombre}
                </a>
            </li>
        `;
    });
    contenedorRelaciones.innerHTML = resultado;

    const select = document.getElementById('id_relacion_ea');
    select.innerHTML = '<option value="">Selecciona una relación</option>';
    datos.forEach(dato => {
        select.innerHTML += `<option value="${dato.id_relacion}">${dato.nombre}</option>`;
    });
};

const cargarEstudiantesApoderados = (datos) => {
    let resultado = '';
    datos.forEach(dato => {
        resultado += `
            <li>
                <a href="#" onclick="editarEstudianteApoderado(${dato.id_estudiante_apoderado}, ${dato.id_estudiante}, ${dato.id_apoderado}, ${dato.id_relacion})">
                    ${dato.NombreEstudiante} - ${dato.NombreApoderado} (${dato.Relacion})
                </a>
            </li>
        `;
    });
    contenedorEstudiantesApoderados.innerHTML = resultado;
};

const cargarEstudiantes = () => {
    fetch(`${urlBase}/estudiantes`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
    .then(response => response.json())
    .then(data => {
        const select = document.getElementById('id_estudiante');
        select.innerHTML = '<option value="">Selecciona un estudiante</option>';
        data.forEach(estudiante => {
            select.innerHTML += `<option value="${estudiante.id_estudiante}">${estudiante.nombre} ${estudiante.apellido1}</option>`;
        });
    })
    .catch(err => console.log('Error al cargar estudiantes:', err));
};

const cargarApoderadosSelect = () => {
    fetch(`${urlBase}/apoderados`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
    .then(response => response.json())
    .then(data => {
        const select = document.getElementById('id_apoderado');
        select.innerHTML = '<option value="">Selecciona un apoderado</option>';
        data.forEach(apoderado => {
            select.innerHTML += `<option value="${apoderado.id_apoderado}">${apoderado.nombre} ${apoderado.apellido1}</option>`;
        });
    })
    .catch(err => console.log('Error al cargar apoderados:', err));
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

cargarEstudiantes();
cargarApoderadosSelect();

// Actualizar Apoderado
formApoderado.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('id_apoderado').value;
    if (!id) {
        errorApoderado.textContent = 'Selecciona un apoderado para actualizar';
        return;
    }
    const data = {
        nombre: document.getElementById('nombre').value,
        apellido1: document.getElementById('apellido1').value,
        apellido2: document.getElementById('apellido2').value || null,
        correo: document.getElementById('correo').value || null,
        direccion: document.getElementById('direccion').value,
        ci: document.getElementById('ci').value,
        contacto: document.getElementById('contacto').value
    };

    fetch(`${urlBase}/apoderados/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formApoderado.reset();
        document.getElementById('id_apoderado').value = '';
        fetch(`${urlBase}/apoderados`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
            .then(response => response.json())
            .then(data => cargarApoderados(data));
        cargarApoderadosSelect();
    })
    .catch(err => {
        errorApoderado.textContent = 'Error: ' + err.message;
    });
});

// Actualizar Relación
formRelacion.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('id_relacion').value;
    if (!id) {
        errorRelacion.textContent = 'Selecciona una relación para actualizar';
        return;
    }
    const data = { nombre: document.getElementById('nombre-relacion').value };

    fetch(`${urlBase}/relaciones/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formRelacion.reset();
        document.getElementById('id_relacion').value = '';
        fetch(`${urlBase}/relaciones`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
            .then(response => response.json())
            .then(data => cargarRelaciones(data));
    })
    .catch(err => {
        errorRelacion.textContent = 'Error: ' + err.message;
    });
});

// Actualizar Relación Estudiante-Apoderado
formEstudianteApoderado.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('id_estudiante_apoderado').value;
    if (!id) {
        errorEstudianteApoderado.textContent = 'Selecciona una relación estudiante-apoderado para actualizar';
        return;
    }
    const data = {
        id_estudiante: document.getElementById('id_estudiante').value,
        id_apoderado: document.getElementById('id_apoderado').value,
        id_relacion: document.getElementById('id_relacion_ea').value
    };

    fetch(`${urlBase}/estudiantes-apoderados/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formEstudianteApoderado.reset();
        document.getElementById('id_estudiante_apoderado').value = '';
        fetch(`${urlBase}/estudiantes-apoderados`, { method: 'GET', headers: { 'Content-Type': 'application/json' } })
            .then(response => response.json())
            .then(data => cargarEstudiantesApoderados(data));
    })
    .catch(err => {
        errorEstudianteApoderado.textContent = 'Error: ' + err.message;
    });
});

function editarApoderado(id, nombre, apellido1, apellido2, correo, direccion, ci, contacto) {
    document.getElementById('id_apoderado').value = id;
    document.getElementById('nombre').value = nombre;
    document.getElementById('apellido1').value = apellido1;
    document.getElementById('apellido2').value = apellido2 || '';
    document.getElementById('correo').value = correo || '';
    document.getElementById('direccion').value = direccion;
    document.getElementById('ci').value = ci;
    document.getElementById('contacto').value = contacto;
}

function editarRelacion(id, nombre) {
    document.getElementById('id_relacion').value = id;
    document.getElementById('nombre-relacion').value = nombre;
}

function editarEstudianteApoderado(id, id_estudiante, id_apoderado, id_relacion) {
    document.getElementById('id_estudiante_apoderado').value = id;
    document.getElementById('id_estudiante').value = id_estudiante;
    document.getElementById('id_apoderado').value = id_apoderado;
    document.getElementById('id_relacion_ea').value = id_relacion;
}

document.getElementById('cancelar').addEventListener('click', () => {
    formApoderado.reset();
    document.getElementById('id_apoderado').value = '';
    errorApoderado.textContent = '';
});

document.getElementById('cancelar-relacion').addEventListener('click', () => {
    formRelacion.reset();
    document.getElementById('id_relacion').value = '';
    errorRelacion.textContent = '';
});

document.getElementById('cancelar-estudiante-apoderado').addEventListener('click', () => {
    formEstudianteApoderado.reset();
    document.getElementById('id_estudiante_apoderado').value = '';
    errorEstudianteApoderado.textContent = '';
});