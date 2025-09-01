const urlBase = 'http://localhost:4500/api';


document.getElementById('personaRelacionDeleteForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const id = document.getElementById('id').value;
    try {
        const response = await fetch(urlBase + `/persona-relacion/${id}`, {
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
