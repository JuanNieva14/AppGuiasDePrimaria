CREATE DATABASE IF NOT EXISTS colegio;
USE colegio;

CREATE TABLE materias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

INSERT INTO materias (nombre) VALUES
('Matematicas'), ('Espanol'), ('Ciencias Naturales'),
('Ciencias Sociales'), ('Ingles'), ('Educacion Artistica');

CREATE TABLE grados (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL
);

INSERT INTO grados (nombre) VALUES
('1°'), ('2°'), ('3°'), ('4°'), ('5°'), ('6°');

CREATE TABLE guias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(200) NOT NULL,
    codigo VARCHAR(50),
    materia_id INT,
    grado_id INT,
    descripcion TEXT,
    precio DECIMAL(10,2) DEFAULT 0,
    disponible TINYINT(1) DEFAULT 1,
    archivo_url VARCHAR(500),
    FOREIGN KEY (materia_id) REFERENCES materias(id),
    FOREIGN KEY (grado_id) REFERENCES grados(id)
);

INSERT INTO guias (titulo, codigo, materia_id, grado_id, descripcion, precio, disponible)
VALUES
('Sumas y restas basicas', 'GUI-001', 1, 1, 'Ejercicios de sumas y restas para primer grado', 15.00, 1),
('Lectura comprensiva', 'GUI-002', 2, 2, 'Textos cortos con preguntas de comprension', 20.00, 1),
('El ciclo del agua', 'GUI-003', 3, 3, 'Actividades sobre el ciclo del agua en la naturaleza', 18.00, 1),
('Mapa de Colombia', 'GUI-004', 4, 4, 'Ejercicios de geografia con mapa politico', 12.00, 1),
('Verbos en ingles', 'GUI-005', 5, 5, 'Conjugacion de verbos regulares en presente', 22.00, 0);