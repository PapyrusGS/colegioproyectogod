const express = require('express');
const router = express.Router();
const { conexion } = require('./config/conexion');

router.get('/estudiantes/:id/asignatura/:materia', (req, res) => {
    const idEstudiante = req.params.id;
    const materia = req.params.materia;
    const gestion = req.query.gestion || 2025; // Usa query parameter, con valor por defecto 2025

    // Validar parámetros
    if (!idEstudiante || isNaN(idEstudiante)) {
        return res.status(400).json({ mensaje: 'ID de estudiante inválido' });
    }
    if (!materia) {
        return res.status(400).json({ mensaje: 'Materia es requerida' });
    }
    if (gestion && isNaN(gestion)) {
        return res.status(400).json({ mensaje: 'Gestión debe ser un número' });
    }

    const sql = `
        SELECT 
            e.id_estudiante,
            CONCAT(e.nombre, ' ', e.apellido1, IFNULL(CONCAT(' ', e.apellido2), '')) AS NombreEstudiante,
            g.nivel,
            g.grado,
            g.paralelo,
            a.nombre AS Asignatura,
            CONCAT(p.nombre, ' ', p.apellido1, IFNULL(CONCAT(' ', p.apellido2), '')) AS NombreDocente
        FROM 
            TEstudiantes e
            INNER JOIN TEstudiantes_Grados eg ON e.id_estudiante = eg.id_estudiante
            INNER JOIN TGrados g ON eg.id_grado = g.id_grado
            INNER JOIN TGrados_Asignaturas ga ON g.id_grado = ga.id_grado
            INNER JOIN TAsignaturas a ON ga.id_asignatura = a.id_asignatura
            INNER JOIN TAsignaturas_Profesores ap ON a.id_asignatura = ap.id_asignatura
            INNER JOIN TPersonal p ON ap.id_personal = p.id_personal
        WHERE 
            e.id_estudiante = ?
            AND a.nombre = ?
            AND eg.gestion = ?
    `;

    req.conexion.query(sql, [idEstudiante, materia, gestion], (err, result) => {
        if (err) {
            console.log('Error en la consulta', err);
            return res.status(500).json({ mensaje: 'Error al consultar la base de datos' });
        }
        if (result.length === 0) {
            return res.status(404).json({ mensaje: 'No se encontraron datos para el estudiante, materia o gestión especificados' });
        }
        res.json(result[0]); // Devuelve el primer resultado (debería ser único)
    });
});

router.get('/estudiantes', (req, res) => {
    let sql = 'SELECT * FROM TEstudiantes';
    req.conexion.query(sql, (err, result) => {
        if (err) {
            console.log('Error en la consulta', err);
            res.status(500).json({ mensaje: 'Error al consultar' });
        } else {
            res.send(result);
        }
    });
});

router.post('/estudiantes', (req, res) => {
    let sqlMax = 'SELECT IFNULL(MAX(id_estudiante), 0) AS maxId FROM TEstudiantes';
    req.conexion.query(sqlMax, (err, result) => {
        if (err) {
            console.log('Error al obtener último id_estudiante', err);
            return res.status(500).json({ mensaje: 'Error al generar ID' });
        }

        let nuevoId = result[0].maxId + 1;
        let data = {
            id_estudiante: nuevoId,
            nombre: req.body.nombre,
            apellido1: req.body.apellido1,
            apellido2: req.body.apellido2 || null,
            fecha_nacimiento: req.body.fecha_nacimiento,
            correo: req.body.correo || null,
            direccion: req.body.direccion,
            ci: req.body.ci,
            contacto: req.body.contacto
        };
        let sqlInsert = 'INSERT INTO TEstudiantes SET ?';
        req.conexion.query(sqlInsert, data, (err, resul) => {
            if (err) {
                console.log('Error en el insert', err);
                res.status(500).json({ mensaje: 'Error al insertar' });
            } else {
                res.json({ mensaje: 'Estudiante creado', id_generado: nuevoId, data: data });
            }
        });
    });
});

router.put('/estudiantes/:id', (req, res) => {
    let id = req.params.id;
    let data = {
        nombre: req.body.nombre,
        apellido1: req.body.apellido1,
        apellido2: req.body.apellido2 || null,
        fecha_nacimiento: req.body.fecha_nacimiento,
        correo: req.body.correo || null,
        direccion: req.body.direccion,
        ci: req.body.ci,
        contacto: req.body.contacto
    };
    let sql = 'UPDATE TEstudiantes SET ? WHERE id_estudiante = ?';
    req.conexion.query(sql, [data, id], (err, result) => {
        if (err) {
            console.log('Error en el update', err);
            res.status(500).json({ mensaje: 'Error al actualizar' });
        } else {
            res.json({ mensaje: 'Estudiante actualizado correctamente' });
        }
    });
});

router.delete('/estudiantes/:id', (req, res) => {
    let id = req.params.id;
    let sql = 'DELETE FROM TEstudiantes WHERE id_estudiante = ?';
    req.conexion.query(sql, [id], (err, result) => {
        if (err) {
            console.log('Error al eliminar estudiante', err);
            res.status(500).json({ mensaje: 'Error al eliminar' });
        } else {
            res.json({ mensaje: 'Estudiante eliminado correctamente' });
        }
    });
});

router.get('/estudiantes/:id', (req, res) => {
    let id = req.params.id;
    let sql = `
        SELECT 
            e.id_estudiante,
            e.nombre AS NombreEstudiante,
            e.apellido1 AS PrimerApellido,
            COALESCE(e.apellido2, '') AS SegundoApellido,
            e.fecha_nacimiento AS FechaNacimiento,
            e.correo AS Correo,
            e.direccion AS Direccion,
            e.ci AS CarnetIdentidad,
            e.contacto AS Contacto
        FROM 
            TEstudiantes e
        WHERE e.id_estudiante = ?
    `;
    req.conexion.query(sql, [id], (err, result) => {
        if (err) {
            res.json({ mensaje: 'error' });
            console.log('Error en la consulta', err);
        } else {
            res.send(result.length > 0 ? result[0] : { mensaje: 'No encontrado' });
        }
    });
});

module.exports = router;