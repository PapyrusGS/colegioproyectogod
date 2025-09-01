const urlBase = 'http://localhost:4500/api';

document.getElementById('docenteAsignaturaPutForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const id = document.getElementById('id').value;
    const id_docente = document.getElementById('id_docente').value;
    const id_asignatura = document.getElementById('id_asignatura').value;
    try {
        const response = await fetch(urlBase + `/docentes-asignaturas/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id_docente, id_asignatura })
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
