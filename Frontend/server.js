const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '1234567', // Cambia por tu contraseña
    database: 'colegiopublico'
});

// tcargo
app.get('/api/cargos', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM tcargo');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al consultar cargos', error: err.message });
    }
});

app.post('/api/cargos', async (req, res) => {
    const { nombre, sueldo_base } = req.body;
    if (!nombre || !sueldo_base) {
        return res.status(400).json({ mensaje: 'El nombre y el sueldo base son obligatorios' });
    }
    if (sueldo_base <= 0) {
        return res.status(400).json({ mensaje: 'El sueldo base debe ser mayor que 0' });
    }
    try {
        const [result] = await pool.query('INSERT INTO tcargo (nombre, sueldo_base) VALUES (?, ?)', [nombre, sueldo_base]);
        res.json({ mensaje: 'Cargo creado', id: result.insertId });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al crear cargo', error: err.message });
    }
});

app.put('/api/cargos/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, sueldo_base } = req.body;
    if (!nombre || !sueldo_base) {
        return res.status(400).json({ mensaje: 'El nombre y el sueldo base son obligatorios' });
    }
    if (sueldo_base <= 0) {
        return res.status(400).json({ mensaje: 'El sueldo base debe ser mayor que 0' });
    }
    try {
        const [result] = await pool.query('UPDATE tcargo SET nombre = ?, sueldo_base = ? WHERE id_cargo = ?', [nombre, sueldo_base, id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Cargo no encontrado' });
        }
        res.json({ mensaje: 'Cargo actualizado' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al actualizar cargo', error: err.message });
    }
});

app.delete('/api/cargos/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM tcargo WHERE id_cargo = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Cargo no encontrado' });
        }
        res.json({ mensaje: 'Cargo eliminado' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al eliminar cargo', error: err.message });
    }
});

// tapoderados
app.get('/api/apoderados', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM tapoderados');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al consultar apoderados', error: err.message });
    }
});

app.post('/api/apoderados', async (req, res) => {
    const { nombre, apellido1, apellido2, correo, direccion, ci, contacto } = req.body;
    if (!nombre || !apellido1 || !direccion || !ci || !contacto) {
        return res.status(400).json({ mensaje: 'Los campos nombre, apellido1, dirección, ci y contacto son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'INSERT INTO tapoderados (nombre, apellido1, apellido2, correo, direccion, ci, contacto) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [nombre, apellido1, apellido2 || null, correo || null, direccion, ci, contacto]
        );
        res.json({ mensaje: 'Apoderado creado', id: result.insertId });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al crear apoderado', error: err.message });
    }
});

app.put('/api/apoderados/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, apellido1, apellido2, correo, direccion, ci, contacto } = req.body;
    if (!nombre || !apellido1 || !direccion || !ci || !contacto) {
        return res.status(400).json({ mensaje: 'Los campos nombre, apellido1, dirección, ci y contacto son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'UPDATE tapoderados SET nombre = ?, apellido1 = ?, apellido2 = ?, correo = ?, direccion = ?, ci = ?, contacto = ? WHERE id_apoderado = ?',
            [nombre, apellido1, apellido2 || null, correo || null, direccion, ci, contacto, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Apoderado no encontrado' });
        }
        res.json({ mensaje: 'Apoderado actualizado' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al actualizar apoderado', error: err.message });
    }
});

app.delete('/api/apoderados/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM tapoderados WHERE id_apoderado = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Apoderado no encontrado' });
        }
        res.json({ mensaje: 'Apoderado eliminado' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al eliminar apoderado', error: err.message });
    }
});

// tpersonal
app.get('/api/personal', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT tpersonal.*, tcargo.nombre AS NombreCargo 
            FROM tpersonal 
            LEFT JOIN tcargo ON tpersonal.id_cargo = tcargo.id_cargo
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al consultar personal', error: err.message });
    }
});

app.post('/api/personal', async (req, res) => {
    const { id_cargo, nombre, apellido1, apellido2, ci, turno, correo, clave, contacto, genero } = req.body;
    if (!id_cargo || !nombre || !apellido1 || !ci || !turno || !correo || !clave || !contacto || !genero) {
        return res.status(400).json({ mensaje: 'Todos los campos obligatorios deben estar completos' });
    }
    try {
        const [result] = await pool.query(
            'INSERT INTO tpersonal (id_cargo, nombre, apellido1, apellido2, ci, turno, correo, clave, contacto, genero) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [id_cargo, nombre, apellido1, apellido2 || null, ci, turno, correo, clave, contacto, genero]
        );
        res.json({ mensaje: 'Personal creado', id: result.insertId });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al crear personal', error: err.message });
    }
});

app.put('/api/personal/:id', async (req, res) => {
    const { id } = req.params;
    const { id_cargo, nombre, apellido1, apellido2, ci, turno, correo, clave, contacto, genero } = req.body;
    if (!id_cargo || !nombre || !apellido1 || !ci || !turno || !correo || !clave || !contacto || !genero) {
        return res.status(400).json({ mensaje: 'Todos los campos obligatorios deben estar completos' });
    }
    try {
        const [result] = await pool.query(
            'UPDATE tpersonal SET id_cargo = ?, nombre = ?, apellido1 = ?, apellido2 = ?, ci = ?, turno = ?, correo = ?, clave = ?, contacto = ?, genero = ? WHERE id_personal = ?',
            [id_cargo, nombre, apellido1, apellido2 || null, ci, turno, correo, clave, contacto, genero, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Personal no encontrado' });
        }
        res.json({ mensaje: 'Personal actualizado' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al actualizar personal', error: err.message });
    }
});

app.delete('/api/personal/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM tpersonal WHERE id_personal = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Personal no encontrado' });
        }
        res.json({ mensaje: 'Personal eliminado' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al eliminar personal', error: err.message });
    }
});

// taulas
app.get('/api/aulas', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM taulas');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al consultar aulas', error: err.message });
    }
});

app.post('/api/aulas', async (req, res) => {
    const { nombre, ubicacion, capacidad, es_laboratorio } = req.body;
    if (!nombre || !ubicacion || !capacidad || es_laboratorio === undefined) {
        return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    if (capacidad <= 0) {
        return res.status(400).json({ mensaje: 'La capacidad debe ser mayor que 0' });
    }
    try {
        const [result] = await pool.query(
            'INSERT INTO taulas (nombre, ubicacion, capacidad, es_laboratorio) VALUES (?, ?, ?, ?)',
            [nombre, ubicacion, capacidad, es_laboratorio]
        );
        res.json({ mensaje: 'Aula creada', id: result.insertId });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al crear aula', error: err.message });
    }
});

app.put('/api/aulas/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, ubicacion, capacidad, es_laboratorio } = req.body;
    if (!nombre || !ubicacion || !capacidad || es_laboratorio === undefined) {
        return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    if (capacidad <= 0) {
        return res.status(400).json({ mensaje: 'La capacidad debe ser mayor que 0' });
    }
    try {
        const [result] = await pool.query(
            'UPDATE taulas SET nombre = ?, ubicacion = ?, capacidad = ?, es_laboratorio = ? WHERE id_aula = ?',
            [nombre, ubicacion, capacidad, es_laboratorio, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Aula no encontrada' });
        }
        res.json({ mensaje: 'Aula actualizada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al actualizar aula', error: err.message });
    }
});

app.delete('/api/aulas/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM taulas WHERE id_aula = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Aula no encontrada' });
        }
        res.json({ mensaje: 'Aula eliminada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al eliminar aula', error: err.message });
    }
});

// testudiantes
app.get('/api/estudiantes', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM testudiantes');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al consultar estudiantes', error: err.message });
    }
});

app.post('/api/estudiantes', async (req, res) => {
    const { nombre, apellido1, apellido2, fecha_nacimiento, correo, direccion, ci, contacto } = req.body;
    if (!nombre || !apellido1 || !fecha_nacimiento || !direccion || !ci || !contacto) {
        return res.status(400).json({ mensaje: 'Los campos nombre, apellido1, fecha_nacimiento, dirección, ci y contacto son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'INSERT INTO testudiantes (nombre, apellido1, apellido2, fecha_nacimiento, correo, direccion, ci, contacto) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [nombre, apellido1, apellido2 || null, fecha_nacimiento, correo || null, direccion, ci, contacto]
        );
        res.json({ mensaje: 'Estudiante creado', id: result.insertId });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al crear estudiante', error: err.message });
    }
});

app.put('/api/estudiantes/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, apellido1, apellido2, fecha_nacimiento, correo, direccion, ci, contacto } = req.body;
    if (!nombre || !apellido1 || !fecha_nacimiento || !direccion || !ci || !contacto) {
        return res.status(400).json({ mensaje: 'Los campos nombre, apellido1, fecha_nacimiento, dirección, ci y contacto son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'UPDATE testudiantes SET nombre = ?, apellido1 = ?, apellido2 = ?, fecha_nacimiento = ?, correo = ?, direccion = ?, ci = ?, contacto = ? WHERE id_estudiante = ?',
            [nombre, apellido1, apellido2 || null, fecha_nacimiento, correo || null, direccion, ci, contacto, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
        }
        res.json({ mensaje: 'Estudiante actualizado' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al actualizar estudiante', error: err.message });
    }
});

app.delete('/api/estudiantes/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM testudiantes WHERE id_estudiante = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Estudiante no encontrado' });
        }
        res.json({ mensaje: 'Estudiante eliminado' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al eliminar estudiante', error: err.message });
    }
});

// tasignaturas
app.get('/api/asignaturas', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM tasignaturas');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al consultar asignaturas', error: err.message });
    }
});

app.post('/api/asignaturas', async (req, res) => {
    const { nombre } = req.body;
    if (!nombre) {
        return res.status(400).json({ mensaje: 'El nombre es obligatorio' });
    }
    try {
        const [result] = await pool.query('INSERT INTO tasignaturas (nombre) VALUES (?)', [nombre]);
        res.json({ mensaje: 'Asignatura creada', id: result.insertId });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al crear asignatura', error: err.message });
    }
});

app.put('/api/asignaturas/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre } = req.body;
    if (!nombre) {
        return res.status(400).json({ mensaje: 'El nombre es obligatorio' });
    }
    try {
        const [result] = await pool.query('UPDATE tasignaturas SET nombre = ? WHERE id_asignatura = ?', [nombre, id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Asignatura no encontrada' });
        }
        res.json({ mensaje: 'Asignatura actualizada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al actualizar asignatura', error: err.message });
    }
});

app.delete('/api/asignaturas/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM tasignaturas WHERE id_asignatura = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Asignatura no encontrada' });
        }
        res.json({ mensaje: 'Asignatura eliminada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al eliminar asignatura', error: err.message });
    }
});

// thorarios
app.get('/api/horarios', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM thorarios');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al consultar horarios', error: err.message });
    }
});

app.post('/api/horarios', async (req, res) => {
    const { turno, hora_inicio, hora_fin, dia_semana } = req.body;
    if (!turno || !hora_inicio || !hora_fin || !dia_semana) {
        return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'INSERT INTO thorarios (turno, hora_inicio, hora_fin, dia_semana) VALUES (?, ?, ?, ?)',
            [turno, hora_inicio, hora_fin, dia_semana]
        );
        res.json({ mensaje: 'Horario creado', id: result.insertId });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al crear horario', error: err.message });
    }
});

app.put('/api/horarios/:id', async (req, res) => {
    const { id } = req.params;
    const { turno, hora_inicio, hora_fin, dia_semana } = req.body;
    if (!turno || !hora_inicio || !hora_fin || !dia_semana) {
        return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'UPDATE thorarios SET turno = ?, hora_inicio = ?, hora_fin = ?, dia_semana = ? WHERE id_horario = ?',
            [turno, hora_inicio, hora_fin, dia_semana, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Horario no encontrado' });
        }
        res.json({ mensaje: 'Horario actualizado' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al actualizar horario', error: err.message });
    }
});

app.delete('/api/horarios/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM thorarios WHERE id_horario = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Horario no encontrado' });
        }
        res.json({ mensaje: 'Horario eliminado' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al eliminar horario', error: err.message });
    }
});

// trelacion_apoderados
app.get('/api/relaciones-apoderados', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM trelacion_apoderados');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al consultar relaciones', error: err.message });
    }
});

app.post('/api/relaciones-apoderados', async (req, res) => {
    const { nombre } = req.body;
    if (!nombre) {
        return res.status(400).json({ mensaje: 'El nombre es obligatorio' });
    }
    try {
        const [result] = await pool.query('INSERT INTO trelacion_apoderados (nombre) VALUES (?)', [nombre]);
        res.json({ mensaje: 'Relación creada', id: result.insertId });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al crear relación', error: err.message });
    }
});

app.put('/api/relaciones-apoderados/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre } = req.body;
    if (!nombre) {
        return res.status(400).json({ mensaje: 'El nombre es obligatorio' });
    }
    try {
        const [result] = await pool.query('UPDATE trelacion_apoderados SET nombre = ? WHERE id_relacion = ?', [nombre, id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Relación no encontrada' });
        }
        res.json({ mensaje: 'Relación actualizada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al actualizar relación', error: err.message });
    }
});

app.delete('/api/relaciones-apoderados/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM trelacion_apoderados WHERE id_relacion = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Relación no encontrada' });
        }
        res.json({ mensaje: 'Relación eliminada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al eliminar relación', error: err.message });
    }
});

// testudiantes_apoderados
app.get('/api/estudiantes-apoderados', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT ea.*, e.nombre AS NombreEstudiante, a.nombre AS NombreApoderado, r.nombre AS NombreRelacion
            FROM testudiantes_apoderados ea
            LEFT JOIN testudiantes e ON ea.id_estudiante = e.id_estudiante
            LEFT JOIN tapoderados a ON ea.id_apoderado = a.id_apoderado
            LEFT JOIN trelacion_apoderados r ON ea.id_relacion = r.id_relacion
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al consultar estudiantes-apoderados', error: err.message });
    }
});

app.post('/api/estudiantes-apoderados', async (req, res) => {
    const { id_estudiante, id_apoderado, id_relacion } = req.body;
    if (!id_estudiante || !id_apoderado || !id_relacion) {
        return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'INSERT INTO testudiantes_apoderados (id_estudiante, id_apoderado, id_relacion) VALUES (?, ?, ?)',
            [id_estudiante, id_apoderado, id_relacion]
        );
        res.json({ mensaje: 'Relación estudiante-apoderado creada', id: result.insertId });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al crear relación estudiante-apoderado', error: err.message });
    }
});

app.put('/api/estudiantes-apoderados/:id', async (req, res) => {
    const { id } = req.params;
    const { id_estudiante, id_apoderado, id_relacion } = req.body;
    if (!id_estudiante || !id_apoderado || !id_relacion) {
        return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'UPDATE testudiantes_apoderados SET id_estudiante = ?, id_apoderado = ?, id_relacion = ? WHERE id_estudiante_apoderado = ?',
            [id_estudiante, id_apoderado, id_relacion, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Relación estudiante-apoderado no encontrada' });
        }
        res.json({ mensaje: 'Relación estudiante-apoderado actualizada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al actualizar relación estudiante-apoderado', error: err.message });
    }
});

app.delete('/api/estudiantes-apoderados/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM testudiantes_apoderados WHERE id_estudiante_apoderado = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Relación estudiante-apoderado no encontrada' });
        }
        res.json({ mensaje: 'Relación estudiante-apoderado eliminada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al eliminar relación estudiante-apoderado', error: err.message });
    }
});

// tcalificaciones
app.get('/api/calificaciones', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT c.*, e.nombre AS NombreEstudiante, a.nombre AS NombreAsignatura
            FROM tcalificaciones c
            LEFT JOIN testudiantes e ON c.id_estudiante = e.id_estudiante
            LEFT JOIN tasignaturas a ON c.id_asignatura = a.id_asignatura
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al consultar calificaciones', error: err.message });
    }
});

app.post('/api/calificaciones', async (req, res) => {
    const { id_estudiante, id_asignatura, calificacion, gestion } = req.body;
    if (!id_estudiante || !id_asignatura || !calificacion || !gestion) {
        return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    if (calificacion < 0 || calificacion > 100) {
        return res.status(400).json({ mensaje: 'La calificación debe estar entre 0 y 100' });
    }
    try {
        const [result] = await pool.query(
            'INSERT INTO tcalificaciones (id_estudiante, id_asignatura, calificacion, gestion) VALUES (?, ?, ?, ?)',
            [id_estudiante, id_asignatura, calificacion, gestion]
        );
        res.json({ mensaje: 'Calificación creada', id: result.insertId });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al crear calificación', error: err.message });
    }
});

app.put('/api/calificaciones/:id', async (req, res) => {
    const { id } = req.params;
    const { id_estudiante, id_asignatura, calificacion, gestion } = req.body;
    if (!id_estudiante || !id_asignatura || !calificacion || !gestion) {
        return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    if (calificacion < 0 || calificacion > 100) {
        return res.status(400).json({ mensaje: 'La calificación debe estar entre 0 y 100' });
    }
    try {
        const [result] = await pool.query(
            'UPDATE tcalificaciones SET id_estudiante = ?, id_asignatura = ?, calificacion = ?, gestion = ? WHERE id_calificacion = ?',
            [id_estudiante, id_asignatura, calificacion, gestion, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Calificación no encontrada' });
        }
        res.json({ mensaje: 'Calificación actualizada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al actualizar calificación', error: err.message });
    }
});

app.delete('/api/calificaciones/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM tcalificaciones WHERE id_calificacion = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Calificación no encontrada' });
        }
        res.json({ mensaje: 'Calificación eliminada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al eliminar calificación', error: err.message });
    }
});

// treportes_disciplinarios
app.get('/api/reportes-disciplinarios', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT r.*, e.nombre AS NombreEstudiante, p.nombre AS NombrePersonal
            FROM treportes_disciplinarios r
            LEFT JOIN testudiantes e ON r.id_estudiante = e.id_estudiante
            LEFT JOIN tpersonal p ON r.id_personal = p.id_personal
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al consultar reportes disciplinarios', error: err.message });
    }
});

app.post('/api/reportes-disciplinarios', async (req, res) => {
    const { id_estudiante, id_personal, fecha_reporte, descripcion, sancion } = req.body;
    if (!id_estudiante || !id_personal || !fecha_reporte || !descripcion || !sancion) {
        return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'INSERT INTO treportes_disciplinarios (id_estudiante, id_personal, fecha_reporte, descripcion, sancion) VALUES (?, ?, ?, ?, ?)',
            [id_estudiante, id_personal, fecha_reporte, descripcion, sancion]
        );
        res.json({ mensaje: 'Reporte disciplinario creado', id: result.insertId });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al crear reporte disciplinario', error: err.message });
    }
});

app.put('/api/reportes-disciplinarios/:id', async (req, res) => {
    const { id } = req.params;
    const { id_estudiante, id_personal, fecha_reporte, descripcion, sancion } = req.body;
    if (!id_estudiante || !id_personal || !fecha_reporte || !descripcion || !sancion) {
        return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'UPDATE treportes_disciplinarios SET id_estudiante = ?, id_personal = ?, fecha_reporte = ?, descripcion = ?, sancion = ? WHERE id_reporte = ?',
            [id_estudiante, id_personal, fecha_reporte, descripcion, sancion, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Reporte disciplinario no encontrado' });
        }
        res.json({ mensaje: 'Reporte disciplinario actualizado' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al actualizar reporte disciplinario', error: err.message });
    }
});

app.delete('/api/reportes-disciplinarios/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM treportes_disciplinarios WHERE id_reporte = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Reporte disciplinario no encontrado' });
        }
        res.json({ mensaje: 'Reporte disciplinario eliminado' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al eliminar reporte disciplinario', error: err.message });
    }
});

// tasistencias_personal
app.get('/api/asistencias-personal', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT ap.*, p.nombre AS NombrePersonal
            FROM tasistencias_personal ap
            LEFT JOIN tpersonal p ON ap.id_personal = p.id_personal
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al consultar asistencias de personal', error: err.message });
    }
});

app.post('/api/asistencias-personal', async (req, res) => {
    const { id_personal, fecha_asistencia, observacion, tipo } = req.body;
    if (!id_personal || !fecha_asistencia || !tipo) {
        return res.status(400).json({ mensaje: 'Los campos id_personal, fecha_asistencia y tipo son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'INSERT INTO tasistencias_personal (id_personal, fecha_asistencia, observacion, tipo) VALUES (?, ?, ?, ?)',
            [id_personal, fecha_asistencia, observacion || null, tipo]
        );
        res.json({ mensaje: 'Asistencia de personal creada', id: result.insertId });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al crear asistencia de personal', error: err.message });
    }
});

app.put('/api/asistencias-personal/:id', async (req, res) => {
    const { id } = req.params;
    const { id_personal, fecha_asistencia, observacion, tipo } = req.body;
    if (!id_personal || !fecha_asistencia || !tipo) {
        return res.status(400).json({ mensaje: 'Los campos id_personal, fecha_asistencia y tipo son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'UPDATE tasistencias_personal SET id_personal = ?, fecha_asistencia = ?, observacion = ?, tipo = ? WHERE id_asistencia = ?',
            [id_personal, fecha_asistencia, observacion || null, tipo, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Asistencia de personal no encontrada' });
        }
        res.json({ mensaje: 'Asistencia de personal actualizada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al actualizar asistencia de personal', error: err.message });
    }
});

app.delete('/api/asistencias-personal/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM tasistencias_personal WHERE id_asistencia = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Asistencia de personal no encontrada' });
        }
        res.json({ mensaje: 'Asistencia de personal eliminada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al eliminar asistencia de personal', error: err.message });
    }
});

// tasignaturas_profesores
app.get('/api/asignaturas-profesores', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT ap.*, a.nombre AS NombreAsignatura, p.nombre AS NombrePersonal
            FROM tasignaturas_profesores ap
            LEFT JOIN tasignaturas a ON ap.id_asignatura = a.id_asignatura
            LEFT JOIN tpersonal p ON ap.id_personal = p.id_personal
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al consultar asignaturas-profesores', error: err.message });
    }
});

app.post('/api/asignaturas-profesores', async (req, res) => {
    const { id_asignatura, id_personal } = req.body;
    if (!id_asignatura || !id_personal) {
        return res.status(400).json({ mensaje: 'Los campos id_asignatura e id_personal son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'INSERT INTO tasignaturas_profesores (id_asignatura, id_personal) VALUES (?, ?)',
            [id_asignatura, id_personal]
        );
        res.json({ mensaje: 'Asignación creada', id: result.insertId });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al crear asignación', error: err.message });
    }
});

app.put('/api/asignaturas-profesores/:id', async (req, res) => {
    const { id } = req.params;
    const { id_asignatura, id_personal } = req.body;
    if (!id_asignatura || !id_personal) {
        return res.status(400).json({ mensaje: 'Los campos id_asignatura e id_personal son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'UPDATE tasignaturas_profesores SET id_asignatura = ?, id_personal = ? WHERE id_asignatura_profesor = ?',
            [id_asignatura, id_personal, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Asignación no encontrada' });
        }
        res.json({ mensaje: 'Asignación actualizada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al actualizar asignación', error: err.message });
    }
});

app.delete('/api/asignaturas-profesores/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM tasignaturas_profesores WHERE id_asignatura_profesor = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Asignación no encontrada' });
        }
        res.json({ mensaje: 'Asignación eliminada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al eliminar asignación', error: err.message });
    }
});

// tgrados
app.get('/api/grados', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT g.*, a.nombre AS NombreAula
            FROM tgrados g
            LEFT JOIN taulas a ON g.id_aula = a.id_aula
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al consultar grados', error: err.message });
    }
});

app.post('/api/grados', async (req, res) => {
    const { id_aula, nivel, grado, paralelo, capacidad } = req.body;
    if (!id_aula || !nivel || !grado || !paralelo || !capacidad) {
        return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    if (capacidad <= 0) {
        return res.status(400).json({ mensaje: 'La capacidad debe ser mayor que 0' });
    }
    try {
        const [result] = await pool.query(
            'INSERT INTO tgrados (id_aula, nivel, grado, paralelo, capacidad) VALUES (?, ?, ?, ?, ?)',
            [id_aula, nivel, grado, paralelo, capacidad]
        );
        res.json({ mensaje: 'Grado creado', id: result.insertId });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al crear grado', error: err.message });
    }
});

app.put('/api/grados/:id', async (req, res) => {
    const { id } = req.params;
    const { id_aula, nivel, grado, paralelo, capacidad } = req.body;
    if (!id_aula || !nivel || !grado || !paralelo || !capacidad) {
        return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    if (capacidad <= 0) {
        return res.status(400).json({ mensaje: 'La capacidad debe ser mayor que 0' });
    }
    try {
        const [result] = await pool.query(
            'UPDATE tgrados SET id_aula = ?, nivel = ?, grado = ?, paralelo = ?, capacidad = ? WHERE id_grado = ?',
            [id_aula, nivel, grado, paralelo, capacidad, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Grado no encontrado' });
        }
        res.json({ mensaje: 'Grado actualizado' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al actualizar grado', error: err.message });
    }
});

app.delete('/api/grados/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM tgrados WHERE id_grado = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Grado no encontrado' });
        }
        res.json({ mensaje: 'Grado eliminado' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al eliminar grado', error: err.message });
    }
});

// testudiantes_grados
app.get('/api/estudiantes-grados', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT eg.*, e.nombre AS NombreEstudiante, g.grado AS NombreGrado
            FROM testudiantes_grados eg
            LEFT JOIN testudiantes e ON eg.id_estudiante = e.id_estudiante
            LEFT JOIN tgrados g ON eg.id_grado = g.id_grado
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al consultar estudiantes-grados', error: err.message });
    }
});

app.post('/api/estudiantes-grados', async (req, res) => {
    const { id_estudiante, id_grado, gestion } = req.body;
    if (!id_estudiante || !id_grado || !gestion) {
        return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'INSERT INTO testudiantes_grados (id_estudiante, id_grado, gestion) VALUES (?, ?, ?)',
            [id_estudiante, id_grado, gestion]
        );
        res.json({ mensaje: 'Asignación estudiante-grado creada', id: result.insertId });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al crear asignación estudiante-grado', error: err.message });
    }
});

app.put('/api/estudiantes-grados/:id', async (req, res) => {
    const { id } = req.params;
    const { id_estudiante, id_grado, gestion } = req.body;
    if (!id_estudiante || !id_grado || !gestion) {
        return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'UPDATE testudiantes_grados SET id_estudiante = ?, id_grado = ?, gestion = ? WHERE id_estudiante_grado = ?',
            [id_estudiante, id_grado, gestion, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Asignación estudiante-grado no encontrada' });
        }
        res.json({ mensaje: 'Asignación estudiante-grado actualizada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al actualizar asignación estudiante-grado', error: err.message });
    }
});

app.delete('/api/estudiantes-grados/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM testudiantes_grados WHERE id_estudiante_grado = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Asignación estudiante-grado no encontrada' });
        }
        res.json({ mensaje: 'Asignación estudiante-grado eliminada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al eliminar asignación estudiante-grado', error: err.message });
    }
});

// tasistencias
app.get('/api/asistencias', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT a.*, e.nombre AS NombreEstudiante, s.nombre AS NombreAsignatura
            FROM tasistencias a
            LEFT JOIN testudiantes e ON a.id_estudiante = e.id_estudiante
            LEFT JOIN tasignaturas s ON a.id_asignatura = s.id_asignatura
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al consultar asistencias', error: err.message });
    }
});

app.post('/api/asistencias', async (req, res) => {
    const { id_estudiante, id_asignatura, fecha_asistencia, tipo, observacion } = req.body;
    if (!id_estudiante || !id_asignatura || !fecha_asistencia || !tipo) {
        return res.status(400).json({ mensaje: 'Los campos id_estudiante, id_asignatura, fecha_asistencia y tipo son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'INSERT INTO tasistencias (id_estudiante, id_asignatura, fecha_asistencia, tipo, observacion) VALUES (?, ?, ?, ?, ?)',
            [id_estudiante, id_asignatura, fecha_asistencia, tipo, observacion || null]
        );
        res.json({ mensaje: 'Asistencia creada', id: result.insertId });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al crear asistencia', error: err.message });
    }
});

app.put('/api/asistencias/:id', async (req, res) => {
    const { id } = req.params;
    const { id_estudiante, id_asignatura, fecha_asistencia, tipo, observacion } = req.body;
    if (!id_estudiante || !id_asignatura || !fecha_asistencia || !tipo) {
        return res.status(400).json({ mensaje: 'Los campos id_estudiante, id_asignatura, fecha_asistencia y tipo son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'UPDATE tasistencias SET id_estudiante = ?, id_asignatura = ?, fecha_asistencia = ?, tipo = ?, observacion = ? WHERE id_asistencia = ?',
            [id_estudiante, id_asignatura, fecha_asistencia, tipo, observacion || null, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Asistencia no encontrada' });
        }
        res.json({ mensaje: 'Asistencia actualizada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al actualizar asistencia', error: err.message });
    }
});

app.delete('/api/asistencias/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM tasistencias WHERE id_asistencia = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Asistencia no encontrada' });
        }
        res.json({ mensaje: 'Asistencia eliminada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al eliminar asistencia', error: err.message });
    }
});

// tgrados_asignaturas
app.get('/api/grados-asignaturas', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT ga.*, g.grado AS NombreGrado, a.nombre AS NombreAsignatura, h.turno AS NombreHorario
            FROM tgrados_asignaturas ga
            LEFT JOIN tgrados g ON ga.id_grado = g.id_grado
            LEFT JOIN tasignaturas a ON ga.id_asignatura = a.id_asignatura
            LEFT JOIN thorarios h ON ga.id_horario = h.id_horario
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al consultar grados-asignaturas', error: err.message });
    }
});

app.post('/api/grados-asignaturas', async (req, res) => {
    const { id_grado, id_asignatura, id_horario, gestion } = req.body;
    if (!id_grado || !id_asignatura || !id_horario || !gestion) {
        return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'INSERT INTO tgrados_asignaturas (id_grado, id_asignatura, id_horario, gestion) VALUES (?, ?, ?, ?)',
            [id_grado, id_asignatura, id_horario, gestion]
        );
        res.json({ mensaje: 'Asignación grado-asignatura creada', id: result.insertId });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al crear asignación grado-asignatura', error: err.message });
    }
});

app.put('/api/grados-asignaturas/:id', async (req, res) => {
    const { id } = req.params;
    const { id_grado, id_asignatura, id_horario, gestion } = req.body;
    if (!id_grado || !id_asignatura || !id_horario || !gestion) {
        return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }
    try {
        const [result] = await pool.query(
            'UPDATE tgrados_asignaturas SET id_grado = ?, id_asignatura = ?, id_horario = ?, gestion = ? WHERE id_grado_asignatura = ?',
            [id_grado, id_asignatura, id_horario, gestion, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Asignación grado-asignatura no encontrada' });
        }
        res.json({ mensaje: 'Asignación grado-asignatura actualizada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al actualizar asignación grado-asignatura', error: err.message });
    }
});

app.delete('/api/grados-asignaturas/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM tgrados_asignaturas WHERE id_grado_asignatura = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Asignación grado-asignatura no encontrada' });
        }
        res.json({ mensaje: 'Asignación grado-asignatura eliminada' });
    } catch (err) {
        res.status(500).json({ mensaje: 'Error al eliminar asignación grado-asignatura', error: err.message });
    }
});

app.listen(4500, () => {
    console.log('Servidor corriendo en http://localhost:4500');
});