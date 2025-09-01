const urlBase = 'http://localhost:4500/api';

document.getElementById('docenteAsignaturaPostForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const id_docente = document.getElementById('id_docente').value;
    const id_asignatura = document.getElementById('id_asignatura').value;
    try {
        const response = await fetch(urlBase + '/docentes-asignaturas', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id_docente, id_asignatura })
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
