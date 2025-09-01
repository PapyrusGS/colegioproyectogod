const express = require('express');
const router = express.Router();
const { conexion } = require('./config/conexion');

router.get('/personal', (req, res) => {
    let sql = 'SELECT * FROM TPersonal';
    req.conexion.query(sql, (err, result) => {
        if (err) {
            console.log('Error en la consulta', err);
            res.status(500).json({ mensaje: 'Error al consultar' });
        } else {
            res.send(result);
        }
    });
});

router.post('/personal', (req, res) => {
    let sqlMax = 'SELECT IFNULL(MAX(id_personal), 0) AS maxId FROM TPersonal';
    req.conexion.query(sqlMax, (err, result) => {
        if (err) {
            console.log('Error al obtener último id_personal', err);
            return res.status(500).json({ mensaje: 'Error al generar ID' });
        }

        let nuevoId = result[0].maxId + 1;
        let data = {
            id_personal: nuevoId,
            id_cargo: req.body.id_cargo,
            nombre: req.body.nombre,
            apellido1: req.body.apellido1,
            apellido2: req.body.apellido2 || null,
            ci: req.body.ci,
            turno: req.body.turno,
            correo: req.body.correo,
            clave: req.body.clave,
            contacto: req.body.contacto,
            genero: req.body.genero
        };
        let sqlInsert = 'INSERT INTO TPersonal SET ?';
        req.conexion.query(sqlInsert, data, (err, resul) => {
            if (err) {
                console.log('Error en el insert', err);
                res.status(500).json({ mensaje: 'Error al insertar' });
            } else {
                res.json({ mensaje: 'Personal creado', id_generado: nuevoId, data: data });
            }
        });
    });
});

router.put('/personal/:id', (req, res) => {
    let id = req.params.id;
    let data = {
        id_cargo: req.body.id_cargo,
        nombre: req.body.nombre,
        apellido1: req.body.apellido1,
        apellido2: req.body.apellido2 || null,
        ci: req.body.ci,
        turno: req.body.turno,
        correo: req.body.correo,
        clave: req.body.clave,
        contacto: req.body.contacto,
        genero: req.body.genero
    };
    let sql = 'UPDATE TPersonal SET ? WHERE id_personal = ?';
    req.conexion.query(sql, [data, id], (err, result) => {
        if (err) {
            console.log('Error en el update', err);
            res.status(500).json({ mensaje: 'Error al actualizar' });
        } else {
            res.json({ mensaje: 'Personal actualizado correctamente' });
        }
    });
});

router.delete('/personal/:id', (req, res) => {
    let id = req.params.id;
    let sql = 'DELETE FROM TPersonal WHERE id_personal = ?';
    req.conexion.query(sql, [id], (err, result) => {
        if (err) {
            console.log('Error al eliminar personal', err);
            res.status(500).json({ mensaje: 'Error al eliminar' });
        } else {
            res.json({ mensaje: 'Personal eliminado correctamente' });
        }
    });
});

router.get('/personal/:id', (req, res) => {
    let id = req.params.id;
    let sql = `
        SELECT 
            p.id_personal,
            p.nombre AS NombrePersonal,
            p.apellido1 AS PrimerApellido,
            COALESCE(p.apellido2, '') AS SegundoApellido,
            c.nombre AS Cargo,
            c.sueldo_base AS SueldoBase,
            p.ci AS CarnetIdentidad,
            p.turno AS Turno,
            p.correo AS Correo,
            p.contacto AS Contacto,
            p.genero AS Genero
        FROM 
            TPersonal p
            INNER JOIN TCargo c ON p.id_cargo = c.id_cargo
        WHERE p.id_personal = ?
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