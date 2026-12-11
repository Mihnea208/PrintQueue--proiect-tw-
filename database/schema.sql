SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS printqueue
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE printqueue;

DROP TABLE IF EXISTS piese;
DROP TABLE IF EXISTS proiecte;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE proiecte (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE piese (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  proiect_id INT UNSIGNED NULL,
  titlu VARCHAR(100) NOT NULL,
  printat BOOLEAN NOT NULL DEFAULT FALSE,
  material ENUM('PLA', 'ABS', 'PETG', 'TPU', 'ASA', 'NYLON') NOT NULL DEFAULT 'PLA',
  durata DECIMAL(5, 2) NOT NULL DEFAULT 2.00,
  gramaj INT UNSIGNED NOT NULL DEFAULT 50,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_piese_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_piese_proiect
    FOREIGN KEY (proiect_id) REFERENCES proiecte (id) ON DELETE SET NULL,
  INDEX idx_piese_user (user_id)
);

-- Date inițiale
INSERT INTO proiecte (nume) VALUES ('Robotics'), ('Thesis'), ('Research');

-- Utilizatori demo, parola pentru amândoi: parola123 (hash bcrypt, cost 10)
INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Demo', 'ana@printqueue.local', '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC'),
  (2, 'Bogdan Demo', 'bogdan@printqueue.local', '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC');

INSERT INTO piese (user_id, proiect_id, titlu, printat, material, durata, gramaj) VALUES
  (1, 1, 'Carcasă senzor proximitate v2', TRUE, 'PLA', 4.5, 120),
  (1, 2, 'Angrenaj reductor planetar', FALSE, 'NYLON', 12.0, 300),
  (1, 3, 'Suport motor pas cu pas', FALSE, 'PETG', 2.0, 45),
  (2, 1, 'Braț robotic articulat', FALSE, 'ABS', 8.5, 210),
  (2, NULL, 'Suport cabluri fără proiect', FALSE, 'TPU', 1.5, 30);