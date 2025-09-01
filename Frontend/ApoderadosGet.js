const urlBase = 'http://localhost:4500/api';
const cuerpoTabla = document.getElementById('cuerpo-tabla');
const errorApoderado = document.getElementById('error-apoderado');

function cargarApoderados() {
    fetch(`${urlBase}/apoderados`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
    .then(response => {
        console.log('Respuesta del servidor:', response.status, response.statusText);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        return response.json();
    })
    .then(data => {
        console.log('Datos recibidos:', data);
        cuerpoTabla.innerHTML = '';
        data.forEach(apoderado => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${apoderado.id_apoderado}</td>
                <td>${apoderado.nombre}</td>
                <td>${apoderado.apellido1}</td>
                <td>${apoderado.apellido2 || ''}</td>
                <td>${apoderado.correo || ''}</td>
                <td>${apoderado.direccion}</td>
                <td>${apoderado.ci}</td>
                <td>${apoderado.contacto}</td>
            `;
            cuerpoTabla.appendChild(fila);
        });
        errorApoderado.textContent = '';
    })
    .catch(err => {
        console.error('Error en fetch:', err);
        errorApoderado.textContent = 'Error: ' + err.message;
    });
}

cargarApoderados();