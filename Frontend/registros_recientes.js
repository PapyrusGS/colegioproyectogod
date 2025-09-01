const urlBase = 'http://localhost:4500/api';

async function getRegistrosRecientes() {
    try {
        const response = await fetch(urlBase + '/registros-recientes');
        const data = await response.json();
        document.getElementById('registros-recientes-list').innerHTML = '<pre>' + JSON.stringify(data, null, 2) + '</pre>';
    } catch (error) {
        alert('Error al obtener datos');
    }
}
