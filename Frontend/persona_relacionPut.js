const urlBase = 'http://localhost:4500/api';

document.getElementById('personaRelacionPutForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const id = document.getElementById('id').value;
    const id_persona = document.getElementById('id_persona').value;
    const id_relacion = document.getElementById('id_relacion').value;
    try {
        const response = await fetch(urlBase + `/persona-relacion/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id_persona, id_relacion })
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
