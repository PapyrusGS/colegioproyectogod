const urlBase = 'http://localhost:4500/api';

document.getElementById('registroRecienteDeleteForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const id = document.getElementById('id').value;
    try {
        const response = await fetch(urlBase + `/registros-recientes/${id}`, {
            method: 'DELETE'
        });
        if (response.ok) {
            alert('Registro eliminado');
        } else {
            alert('Error al eliminar');
        }
    } catch (error) {
        alert('Error de red');
    }
});
