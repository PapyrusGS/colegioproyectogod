const express = require('express');
const router = express.Router();
const { conexion } = require('./config/conexion');

router.get('/reportes-disciplinarios', (req, res) => {
    let sql = 'SELECT * FROM TReportes_Disciplinarios';
    req.conexion.query(sql, (err, result) => {
        if (err) {
            console.log('Error en la consulta', err);
            res.status(500).json({ mensaje: 'Error al consultar' });
        } else {
            res.send(result);
        }
    });
});

router.post('/reportes-disciplinarios', (req, res) => {
    let sqlMax = 'SELECT IFNULL(MAX(id_reporte), 0) AS maxId FROM TReportes_Disciplinarios';
    req.conexion.query(sqlMax, (err, result) => {
        if (err) {
            console.log('Error al obtener último id_reporte', err);
            return res.status(500).json({ mensaje: 'Error al generar ID' });
        }

        let nuevoId = result[0].maxId + 1;
        let data = {
            id_reporte: nuevoId,
            id_estudiante: req.body.id_estudiante,
            id_personal: req.body.id_personal,
            fecha_reporte: req.body.fecha_reporte,
            descripcion: req.body.descripcion,
            sancion: req.body.sancion
        };
        let sqlInsert = 'INSERT INTO TReportes_Disciplinarios SET ?';
        req.conexion.query(sqlInsert, data, (err, resul) => {
            if (err) {
                console.log('Error en el insert', err);
                res.status(500).json({ mensaje: 'Error al insertar' });
            } else {
                res.json({ mensaje: 'Reporte creado', id_generado: nuevoId, data: data });
            }
        });
    });
});

router.put('/reportes-disciplinarios/:id', (req, res) => {
    let id = req.params.id;
    let data = {
        id_estudiante: req.body.id_estudiante,
        id_personal: req.body.id_personal,
        fecha_reporte: req.body.fecha_reporte,
        descripcion: req.body.descripcion,
        sancion: req.body.sancion
    };
    let sql = 'UPDATE TReportes_Disciplinarios SET ? WHERE id_reporte = ?';
    req.conexion.query(sql, [data, id], (err, result) => {
        if (err) {
            console.log('Error en el update', err);
            res.status(500).json({ mensaje: 'Error al actualizar' });
        } else {
            res.json({ mensaje: 'Reporte actualizado correctamente' });
        }
    });
});

router.delete('/reportes-disciplinarios/:id', (req, res) => {
    let id = req.params.id;
    let sql = 'DELETE FROM TReportes_Disciplinarios WHERE id_reporte = ?';
    req.conexion.query(sql, [id], (err, result) => {
        if (err) {
            console.log('Error al eliminar reporte', err);
            res.status(500).json({ mensaje: 'Error al eliminar' });
        } else {
            res.json({ mensaje: 'Reporte eliminado correctamente' });
        }
    });
});

router.get('/reportes-disciplinarios/:id', (req, res) => {
    let id = req.params.id;
    let sql = `
        SELECT 
            rd.id_reporte,
            rd.fecha_reporte AS FechaReporte,
            rd.descripcion AS Descripcion,
            rd.sancion AS Sancion,
            CONCAT(e.nombre, ' ', e.apellido1, COALESCE(' ' + e.apellido2, '')) AS NombreEstudiante,
            e.ci AS CarnetEstudiante,
            CONCAT(p.nombre, ' ', p.apellido1, COALESCE(' ' + p.apellido2, '')) AS NombrePersonal,
            p.ci AS CarnetPersonal
        FROM 
            TReportes_Disciplinarios rd
            INNER JOIN TEstudiantes e ON rd.id_estudiante = e.id_estudiante
            INNER JOIN TPersonal p ON rd.id_personal = p.id_personal
        WHERE rd.id_reporte = ?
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