const urlBase = 'http://localhost:4500/api';
const cuerpoTabla = document.getElementById('cuerpo-tabla');
const errorAula = document.getElementById('error-aula');

function cargarAulas() {
    fetch(`${urlBase}/aulas`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
    .then(response => {
        console.log('Respuesta del servidor:', response.status, response.statusText);
        if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        return response.json();
    })
    .then(data => {
        console.log('Datos recibidos:', data);
        cuerpoTabla.innerHTML = '';
        data.forEach(aula => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${aula.id_aula}</td>
                <td>${aula.nombre}</td>
                <td>${aula.ubicacion}</td>
                <td>${aula.capacidad}</td>
                <td>${aula.es_laboratorio ? 'Sí' : 'No'}</td>
            `;
            cuerpoTabla.appendChild(fila);
        });
        errorAula.textContent = '';
    })
    .catch(err => {
        console.error('Error en fetch:', err);
        errorAula.textContent = 'Error: ' + err.message;
    });
}

cargarAulas();