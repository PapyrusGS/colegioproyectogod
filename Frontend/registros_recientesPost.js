const urlBase = 'http://localhost:4500/api';

document.getElementById('registroRecienteForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const detalle = document.getElementById('detalle').value;
    try {
        const response = await fetch(urlBase + '/registros-recientes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ detalle })
        });
        if (response.ok) {
            alert('Registro agregado');
        } else {
            alert('Error al agregar');
        }
    } catch (error) {
        alert('Error de red');
    }
});
