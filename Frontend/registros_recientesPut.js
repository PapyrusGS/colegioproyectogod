const urlBase = 'http://localhost:4500/api';

document.getElementById('registroRecientePutForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const id = document.getElementById('id').value;
    const detalle = document.getElementById('detalle').value;
    try {
        const response = await fetch(urlBase + `/registros-recientes/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ detalle })
        });
        if (response.ok) {
            alert('Registro actualizado');
        } else {
            alert('Error al actualizar');
        }
    } catch (error) {
        alert('Error de red');
    }
});
