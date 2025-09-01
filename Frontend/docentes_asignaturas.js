const urlBase = 'http://localhost:4500/api';

async function getDocentesAsignaturas() {
    try {
        const response = await fetch(urlBase + '/docentes-asignaturas');
        const data = await response.json();
        document.getElementById('docentes-asignaturas-list').innerHTML = '<pre>' + JSON.stringify(data, null, 2) + '</pre>';
    } catch (error) {
        alert('Error al obtener datos');
    }
}
