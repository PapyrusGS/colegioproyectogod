const urlBase = 'http://localhost:4500/api';


async function getPersonaRelacion() {
    try {
        const response = await fetch(urlBase + '/persona-relacion');
        const data = await response.json();
        document.getElementById('persona-relacion-list').innerHTML = '<pre>' + JSON.stringify(data, null, 2) + '</pre>';
    } catch (error) {
        alert('Error al obtener datos');
    }
}
