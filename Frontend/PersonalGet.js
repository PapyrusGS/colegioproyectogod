const urlBase = 'http://localhost:4500/api';
const cuerpoTabla = document.getElementById('cuerpo-tabla');
const errorPersonal = document.getElementById('error-personal');

function cargarPersonal() {
    fetch(`${urlBase}/personal`, {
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
        data.forEach(persona => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${persona.id_personal}</td>
                <td>${persona.NombreCargo || persona.id_cargo}</td>
                <td>${persona.nombre}</td>
                <td>${persona.apellido1}</td>
                <td>${persona.apellido2 || ''}</td>
                <td>${persona.ci}</td>
                <td>${persona.turno}</td>
                <td>${persona.correo}</td>
                <td>${persona.clave}</td>
                <td>${persona.contacto}</td>
                <td>${persona.genero}</td>
            `;
            cuerpoTabla.appendChild(fila);
        });
        errorPersonal.textContent = '';
    })
    .catch(err => {
        console.error('Error en fetch:', err);
        errorPersonal.textContent = 'Error: ' + err.message;
    });
}

cargarPersonal();