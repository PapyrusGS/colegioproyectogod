const urlBase = 'http://localhost:4500/api';
const formGradoAsignatura = document.getElementById('form-grado-asignatura');
const errorGradoAsignatura = document.getElementById('error-grado-asignatura');
const selectGrado = document.getElementById('id_grado');
const selectAsignatura = document.getElementById('id_asignatura');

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

// Crear Grado-Asignatura
formGradoAsignatura.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = {
        id_grado: parseInt(document.getElementById('id_grado').value),
        id_asignatura: parseInt(document.getElementById('id_asignatura').value)
    };

    fetch(`${urlBase}/grados-asignaturas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.mensaje);
        formGradoAsignatura.reset();
    })
    .catch(err => {
        errorGradoAsignatura.textContent = 'Error: ' + err.message;
    });
});