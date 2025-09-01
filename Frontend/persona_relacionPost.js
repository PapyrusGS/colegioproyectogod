const urlBase = 'http://localhost:4500/api';


document.getElementById('personaRelacionForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const id_persona = document.getElementById('id_persona').value;
    const id_relacion = document.getElementById('id_relacion').value;
    try {
        const response = await fetch(urlBase + '/persona-relacion', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id_persona, id_relacion })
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
