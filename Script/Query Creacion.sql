CREATE DATABASE Colegiopublico;
Go
USE Colegiopublico;
Go

CREATE TABLE TCargo(
	id_cargo INT IDENTITY (1,1),
	nombre NVARCHAR(20),
	sueldo_base INT NOT NULL,
	--Auditoria
	id_personal_a INT NOT NULL,
	fecha_a DATETIME NOT NULL CONSTRAINT DF_TCargos_fecha DEFAULT GETDATE(),
	estado_a BIT NOT NULL CONSTRAINT DF_TCargos_estado DEFAULT 1,
	--Restricciones Llaves
	CONSTRAINT PK_TCargo PRIMARY KEY (id_Cargo),
);

INSERT INTO TCargo (nombre, sueldo_base, id_personal_a)
VALUES('Director', '3000', 1);
GO

CREATE TABLE TPersonal(
	id_personal INT IDENTITY (1,1),
	id_cargo INT NOT NULL,
	nombre NVARCHAR (50) NOT NULL,
	apellido1 NVARCHAR(50) NOT NULL,
	apellido2 NVARCHAR(50),
	ci NVARCHAR(15) NOT NULL,
	turno NVARCHAR(15)NOT NULL,
	correo NVARCHAR(50) NOT NULL,
	clave NVARCHAR(15) NOT NULL,
	contacto INT NOT NULL,
	genero NVARCHAR (10) NOT NULL,
	--Auditoria
	id_personal_a INT NOT NULL,
	fecha_a DATETIME NOT NULL CONSTRAINT DF_TPersonal_fecha DEFAULT GETDATE(),
	estado_a BIT NOT NULL CONSTRAINT DF_TPersonal_estado DEFAULT 1,
	--Restricciones Llaves
	CONSTRAINT PK_TPersonal PRIMARY KEY (id_personal),
	CONSTRAINT UQ_TPersonal_ci UNIQUE (ci),
	CONSTRAINT UQ_TPersonal_correo UNIQUE (correo),
	--Restricciones Llaves Auditoria
	CONSTRAINT FK_TPersonal_id_personal_a_TPersonal FOREIGN KEY (id_personal_a) REFERENCES TPersonal(id_personal),	
);

INSERT INTO TPERSONAL (nombre, id_cargo, apellido1, apellido2, ci, turno, correo, clave, contacto, id_personal_a, genero)
VALUES('admin', 1, 'adminPat', 'adminMat', 111, 'Ma ana', 'admin', 'admin',111, 1, 'Masculino');

--ADD CONSTRAINT FK_TPersonal_id_cargo_TCargo FOREIGN KEY (id_cargo) REFERENCES TCargo(id_cargo);

ALTER TABLE TCargo
	--Restricciones Llaves Auditoria
	--Agregada manualmente debido a error con la llave foranea
	ADD CONSTRAINT FK_TCargos_id_personal_a_TPersonal FOREIGN KEY (id_personal_a) REFERENCES TPersonal(id_personal)
;



CREATE TABLE TApoderados(
	id_apoderado INT IDENTITY (1,1),
	nombre NVARCHAR (50) NOT NULL,
	apellido1 NVARCHAR(50) NOT NULL,
	apellido2 NVARCHAR(50),
	correo NVARCHAR(100),
	direccion NVARCHAR (100) NOT NULL,
	ci NVARCHAR(15) NOT NULL,
	contacto INT NOT NULL,
	--Auditoria
	id_personal_a INT NOT NULL,
	fecha_a DATETIME NOT NULL CONSTRAINT DF_TApoderados_fecha DEFAULT GETDATE(),
	estado_a BIT NOT NULL CONSTRAINT DF_TApoderados_estado DEFAULT 1,
	--Restricciones Llaves
	CONSTRAINT PK_TApoderados PRIMARY KEY(id_apoderado),
	CONSTRAINT UQ_TApoderados_ci UNIQUE(ci),
	CONSTRAINT UQ_TApoderados_correo UNIQUE (correo),
	--Restricciones Llaves Auditoria
	CONSTRAINT FK_TApoderados_id_personal_a_TPersonal FOREIGN KEY (id_personal_a) REFERENCES TPersonal(id_personal),
);


CREATE TABLE TEstudiantes(
	id_estudiante INT IDENTITY (1,1),
	nombre NVARCHAR (50) NOT NULL,
	apellido1 NVARCHAR(50) NOT NULL,
	apellido2 NVARCHAR(50),
	fecha_nacimiento DATE NOT NULL,
	correo NVARCHAR(100),
	direccion NVARCHAR (100) NOT NULL,
	ci NVARCHAR(15) NOT NULL UNIQUE,
	contacto INT NOT NULL,
	--Auditoria
	id_personal_a INT NOT NULL,
	fecha_a DATETIME NOT NULL CONSTRAINT DF_TEstudiantes_fecha DEFAULT GETDATE(),
	estado_a BIT NOT NULL CONSTRAINT DF_TEstudiantes_estado DEFAULT 1,
	--Restricciones Llaves
	CONSTRAINT PK_TEstudiantes PRIMARY KEY (id_estudiante),
	CONSTRAINT UQ_TEstudiantes_ci UNIQUE (ci),
	CONSTRAINT UQ_TEstudiantes_correo UNIQUE (correo),

	--Restricciones Llaves Auditoria
	CONSTRAINT FK_TEstudiantes_id_personal_a_TPersonal FOREIGN KEY (id_personal_a) REFERENCES TPersonal(id_personal),

);

CREATE TABLE TAulas (
	id_aula INT IDENTITY(1,1),
	nombre NVARCHAR(50) NOT NULL,
	ubicacion NVARCHAR(50) NOT NULL,
	--Auditoria
	id_personal_a INT NOT NULL,
	fecha_a DATETIME NOT NULL CONSTRAINT DF_TAulas_fecha DEFAULT GETDATE(),
	estado_a BIT NOT NULL CONSTRAINT DF_TAulas_estado DEFAULT 1,
	--Restricicones Llaves
	CONSTRAINT PK_TAulas PRIMARY KEY (id_aula),
	--Restricciones Llaves Auditoria
	CONSTRAINT FK_TAulas_id_personal_a_TPersonal FOREIGN KEY (id_personal_a) REFERENCES TPersonal(id_personal),

);

CREATE TABLE TAsignaturas(
	id_asignatura INT IDENTITY(1,1),
	nombre NVARCHAR(20) NOT NULL,
	--Auditoria
	id_personal_a INT NOT NULL,
	fecha_a DATETIME NOT NULL CONSTRAINT DF_TAsignaturas_fecha DEFAULT GETDATE(),
	estado_a BIT NOT NULL CONSTRAINT DF_TAsignaturas_estado DEFAULT 1,
	--Restricciones Llaves
	CONSTRAINT PK_TAsignaturas PRIMARY KEY (id_asignatura),
	CONSTRAINT UQ_Tasignaturas_nombre UNIQUE (nombre),
	--Restricciones Llaves Auditoria
	CONSTRAINT FK_TAsignaturas_id_personal_a_TPersonal FOREIGN KEY (id_personal_a) REFERENCES TPersonal(id_personal),

);
CREATE TABLE TLaboratorios(
	id_laboratorio INT IDENTITY(1,1),
	nombre NVARCHAR(50) NOT NULL,
	capacidad INT NOT NULL,
	--Auditoria
	id_personal_a INT NOT NULL,
	fecha_a DATETIME NOT NULL CONSTRAINT DF_TLaboratorios_fecha DEFAULT GETDATE(),
	estado_a BIT NOT NULL CONSTRAINT DF_TLaboratorios_estado DEFAULT 1,
	--Restricciones Llaves
	CONSTRAINT PK_TLaboratorios PRIMARY KEY (id_laboratorio),
	--Restricciones Llaves Auditoria
	CONSTRAINT FK_TLaboratorios_id_personal_a_TPersonal FOREIGN KEY (id_personal_a) REFERENCES TPersonal(id_personal),


);

CREATE TABLE THorarios(
	id_horario INT IDENTITY(1,1),
	turno NVARCHAR(15) NOT NULL,
	hora_inicio TIME NOT NULL,
	hora_fin TIME NOT NULL,
	dia_semana NVARCHAR(10) NOT NULL,
	--Auditoria
	id_personal_a INT NOT NULL,
	fecha_a DATETIME NOT NULL CONSTRAINT DF_THorarios_fecha DEFAULT GETDATE(),
	estado_a BIT NOT NULL CONSTRAINT DF_THorarios_estado DEFAULT 1,
	--Restricciones Llaves
	CONSTRAINT PK_THorarios PRIMARY KEY (id_horario),
	CONSTRAINT CHK_THorarios_dia_semana CHECK (dia_semana IN ('Lunes', 'Martes', 'Miercoles', 'Jueves', 'Viernes')),
	--Restricciones Llaves Auditoria
	CONSTRAINT FK_THorarios_id_personal_a_TPersonal FOREIGN KEY (id_personal_a) REFERENCES TPersonal(id_personal),

);
CREATE TABLE TRelacion_Apoderados(
	id_relacion INT IDENTITY (1,1),
	nombre NVARCHAR(15) NOT NULL,
	--Auditoria
	id_personal_a INT NOT NULL,
	fecha_a DATETIME NOT NULL CONSTRAINT DF_TRelacion_Apoderados_fecha DEFAULT GETDATE(),
	estado_a BIT NOT NULL CONSTRAINT DF_TRelacion_Apoderados_estado DEFAULT 1,
	--Restriccion Llave primaria
	CONSTRAINT PK_TRelacion_Apoderados PRIMARY KEY (id_relacion),
	CONSTRAINT UQ_TRelacion_Apoderados UNIQUE (nombre),
	--Restriccion Llaves Auditoria
	CONSTRAINT FK_TRelacion_Apoderados_id_personal_a_TPersonal FOREIGN KEY (id_personal_a) REFERENCES TPersonal(id_personal),

);

CREATE TABLE TEstudiantes_Apoderados(
	id_estudiante_apoderado INT IDENTITY (1,1),
	id_estudiante INT NOT NULL,
	id_apoderado INT NOT NULL,
	id_relacion INT NOT NULL,
	--Auditoria
	id_personal_a INT NOT NULL,
	fecha_a DATETIME NOT NULL CONSTRAINT DF_TEstudiantes_Apoderados_fecha DEFAULT GETDATE(),
	estado_a BIT NOT NULL CONSTRAINT DF_TEstudiantes_Apoderados DEFAULT 1,
	--LLaves Tabla
	CONSTRAINT PK_TEstudiantes_Apoderados PRIMARY KEY (id_estudiante_apoderado),
	CONSTRAINT FK_TEstudiantes_Apoderados_id_estudiante_TEstudiantes FOREIGN KEY (id_estudiante) REFERENCES TEstudiantes(id_estudiante),
	CONSTRAINT FK_TEstudiantes_Apoderados_id_apoderado_TApoderados FOREIGN KEY (id_apoderado) REFERENCES TApoderados(id_apoderado),
	CONSTRAINT FK_TEstudiantes_Apoderados_id_relacion_TRelacion_Apoderados FOREIGN KEY (id_estudiante) REFERENCES TRelacion_Apoderados(id_relacion),
	--Llaves auditoria
	CONSTRAINT FK_TEstudiantes_Apoderados_id_personal_a_TPersonal FOREIGN KEY (id_personal_a) REFERENCES TPersonal(id_personal),
);

CREATE TABLE TCalificaciones(
	id_calificacion INT IDENTITY (1,1),
	id_estudiante INT NOT NULL,
	id_asignatura INT NOT NULL,
	calificacion INT NOT NULL, --Convertir valor decimal ingresado por el programa
	gestion NVARCHAR(10) NOT NULL,
	--Auditoria
	id_personal_a INT NOT NULL,
	fecha_a DATETIME NOT NULL CONSTRAINT DF_TCalificaciones_fecha DEFAULT GETDATE(),
	estado_a BIT NOT NULL CONSTRAINT DF_TCalificaciones_estado DEFAULT 1,
	--Llaves Tabla
	CONSTRAINT PK_TCalificaciones PRIMARY KEY (id_calificacion),
	CONSTRAINT FK_Calificaciones_id_estudiante_TEstudiantes FOREIGN KEY (id_estudiante) REFERENCES TEstudiantes (id_estudiante),
	CONSTRAINT FK_TCalificaciones_id_asignatura_TAsignaturas FOREIGN KEY (id_asignatura) REFERENCES TAsignaturas(id_asignatura),
	--Llaves auditoria
	CONSTRAINT FK_TCalificaciones_id_personal_a_TPersonal FOREIGN KEY (id_personal_a) REFERENCES TPersonal(id_personal),
);

CREATE TABLE TReportes_Disciplinarios(
	id_reporte_disciplinario INT IDENTITY(1,1),
	id_estudiante INT NOT NULL,
	id_personal INT NOT NULL,
	fecha_reporte DATETIME NOT NULL,
	descripcion NVARCHAR(255) NOT NULL,
	sancion NVARCHAR(50) NOT NULL,
	--Auditoria
	id_personal_a INT NOT NULL,
	fecha_a DATETIME NOT NULL CONSTRAINT DF_TReportes_Disciplinarios_fecha DEFAULT GETDATE(),
	estado_a BIT NOT NULL CONSTRAINT DF_TReportes_Disciplinarios_estado DEFAULT 1,
	--Llaves Tabla
	CONSTRAINT PK_TReportesDisciplinarios PRIMARY KEY (id_reporte_disciplinario),
	CONSTRAINT FK_TReportes_Disciplinarios_id_estudiante_TEstudiantes FOREIGN KEY (id_estudiante) REFERENCES TEstudiantes(id_estudiante),
	CONSTRAINT KF_TReportes_Disiciplinarios_id_personal_TPersonal FOREIGN KEY (id_personal) REFERENCES TPersonal (id_personal),
	--Llaves auditoria
	CONSTRAINT FK_TReportes_Disciplinarios_id_personal_a_TPersonal FOREIGN KEY (id_personal_a) REFERENCES TPersonal(id_personal),
);

CREATE TABLE TAsistencias_Personal(
	id_asistencia INT IDENTITY(1,1),
	id_personal INT NOT NULL,
	fecha_asistencia DATETIME NOT NULL CONSTRAINT DF_TAsistencias_Personal DEFAULT GETDATE(),
	observacion NVARCHAR(255),
	tipo NVARCHAR(20) NOT NULL,
	--Auditoria
	id_personal_a INT NOT NULL,
	fecha_a DATETIME NOT NULL CONSTRAINT DF_TAsistencias_Personal_fecha DEFAULT GETDATE(),
	estado_a BIT NOT NULL CONSTRAINT DF_TAsistencias_Personal_estado DEFAULT 1,
	--Llaves tabla
	CONSTRAINT PK_TAsistencias_Personal PRIMARY KEY (id_asistencia),
	CONSTRAINT FK_TAsistencias_Personal_id_personal_TPersonal FOREIGN KEY (id_personal) REFERENCES TPersonal(id_personal),
	--Llaves auditoria
	CONSTRAINT FK_TAsistencias_Personal_id_personal_a_TPersonal FOREIGN KEY (id_personal_a) REFERENCES TPersonal(id_personal),
);

CREATE TABLE TAsignaturas_Profesores(
	id_asignatura_profesor INT IDENTITY (1,1),
	id_asignatura INT NOT NULL,
	id_personal INT NOT NULL,
	--Auditoria
	id_personal_a INT NOT NULL,
	fecha_a DATETIME NOT NULL CONSTRAINT DF_TAsignaturas_Profesores_fecha DEFAULT GETDATE(),
	estado_a BIT NOT NULL CONSTRAINT DF_TAsignaturas_Profesores_estado DEFAULT 1,
	--Llaves Tabla
	CONSTRAINT PK_TAsignaturas_Profesores PRIMARY KEY (id_asignatura_profesor),
	CONSTRAINT FK_TAsignaturas_Profesores_id_asignatura_TAsignatura FOREIGN KEY (id_asignatura) REFERENCES TAsignaturas(id_asignatura),
	CONSTRAINT FK_TAsignaturas_Profesores_id_profesor_TProfesor FOREIGN KEY (id_personal) REFERENCES TPersonal(id_personal),
	--Llaves auditoria
	CONSTRAINT FK_TAsignaturas_Profesores_id_personal_a_TPersonal FOREIGN KEY (id_personal_a) REFERENCES TPersonal(id_personal),
);

CREATE TABLE TGrados(
	id_grado INT IDENTITY (1,1),
	id_aula INT NOT NULL,
	nivel NVARCHAR(15) NOT NULL, --primaria, secundaria ...
	grado NVARCHAR(15) NOT NULL, --primero, segundo, tercero ...
	paralelo NVARCHAR(10) NOT NULL, -- A, B, C ....
	capacidad INT NOT NULL,
	--Auditoria
	id_personal_a INT NOT NULL,
	fecha_a DATETIME NOT NULL CONSTRAINT DF_TGrados_fecha DEFAULT GETDATE(),
	estado_a BIT NOT NULL CONSTRAINT DF_TGrados_estado DEFAULT 1,
	--LlavesTabla
	CONSTRAINT PK_TGrados PRIMARY KEY (id_grado),
	CONSTRAINT FK_TGrados_id_aula_TAulas FOREIGN KEY (id_aula) REFERENCES TAulas(id_aula), 
	--Llaves auditoria
	CONSTRAINT FK_TGrados_id_personal_a_TPersonal FOREIGN KEY (id_personal_a) REFERENCES TPersonal(id_personal),
);

CREATE TABLE TEstudiantes_Grados(
	id_estudiante_grado INT IDENTITY (1,1),
	id_estudiante INT NOT NULL,
	id_grado INT NOT NULL,
	gestion INT NOT NULL,
	--Auditoria
	id_personal_a INT NOT NULL,
	fecha_a DATETIME NOT NULL CONSTRAINT DF_TEstudiantes_Grados_fecha DEFAULT GETDATE(),
	estado_a BIT NOT NULL CONSTRAINT DF_TEstudiantes_Grados_estado DEFAULT 1,
	--LlavesTabla
	CONSTRAINT PK_TEstudiantes_Grados PRIMARY KEY (id_estudiante_grado),
	CONSTRAINT FK_TEstudiantes_Grados_id_estudiante_TEstudiantes FOREIGN KEY (id_estudiante) REFERENCES TEstudiantes(id_estudiante),
	CONSTRAINT FK_TEstudiantes_Grados_id_grado_TGrados FOREIGN KEY (id_grado) REFERENCES TGrados(id_grado),
	--Llaves auditoria
	CONSTRAINT FK_TEstudiantes_Grados_id_personal_a_TPersonal FOREIGN KEY (id_personal_a) REFERENCES TPersonal(id_personal),
);

CREATE TABLE TAsistencias(
	id_asistencia INT IDENTITY(1,1),
	id_estudiante INT NOT NULL,
	id_asignatura INT NOT NULL,
	fecha_asistencia DATETIME CONSTRAINT DF_TAsistencias_fecha_asistencia DEFAULT GETDATE(),
	tipo NVARCHAR(15) NOT NULL,
	observacion NVARCHAR(255),
	--Auditoria
	id_personal_a INT NOT NULL,
	fecha_a DATETIME NOT NULL CONSTRAINT DF_TAsistencias_fecha DEFAULT GETDATE(),
	estado_a BIT NOT NULL CONSTRAINT DF_TAsistencias_estado DEFAULT 1,
	--LlavesTabla
	CONSTRAINT PK_TAsistencias PRIMARY KEY (id_asistencia),
	CONSTRAINT FK_TAsistencias_id_estudiante_TEstudiantes FOREIGN KEY (id_estudiante) REFERENCES TEstudiantes(id_estudiante),
	CONSTRAINT FK_TAsistencias_id_asignatura_TAsignatura FOREIGN KEY (id_asignatura) REFERENCES TAsignaturas (id_asignatura),
	--Llaves auditoria
	CONSTRAINT FK_TAsistencias_id_personal_a_TPersonal FOREIGN KEY (id_personal_a) REFERENCES TPersonal(id_personal),
);

CREATE TABLE TGrados_Asignaturas(
	id_grado_asignatura INT IDENTITY (1,1),
	id_grado INT NOT NULL,
	id_asignatura INT NOT NULL,
	id_horario INT NOT NULL,
	id_laboratorio INT, --Opcional para materias que requieran laboratorio (computacion, quimica ...)
	gestion INT NOT NULL,
	--Auditoria
	id_personal_a INT NOT NULL,
	fecha_a DATETIME NOT NULL CONSTRAINT DF_TGrados_Asignaturas_fecha DEFAULT GETDATE(),
	estado_a BIT NOT NULL CONSTRAINT DF_TGrados_Asignaturas_estado DEFAULT 1,
	--LlavesTabla
	CONSTRAINT PK_Grados_Asignaturas PRIMARY KEY (id_grado_asignatura),
	CONSTRAINT FK_TGrados_Asignaturas_id_grado_TGrados FOREIGN KEY (id_grado) REFERENCES TGrados (id_grado),
	CONSTRAINT FK_TGrados_Asignaturas_id_asignatura_TAsignatura FOREIGN KEY (id_asignatura) REFERENCES TAsignaturas (id_asignatura),
	CONSTRAINT FK_TGrados_Asignaturas_id_horario_THorarios FOREIGN KEY (id_horario) REFERENCES THorarios (id_horario),
	CONSTRAINT FK_TGrados_Asignaturas_id_laboratorio_TLaboratorios FOREIGN KEY (id_laboratorio) REFERENCES TLaboratorios (id_laboratorio),

	--Llaves auditoria
	CONSTRAINT FK_TGrados_Asignaturas_id_personal_a_TPersonal FOREIGN KEY (id_personal_a) REFERENCES TPersonal(id_personal),
);
