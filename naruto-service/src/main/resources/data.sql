INSERT INTO personajes (id, nombre, descripcion, imagen_frente, imagen_espalda) VALUES
(1, 'Naruto Uzumaki', 'Ninja de Konoha y protagonista.', 'http://localhost:5173/images/naruto/naruto-frente.svg', 'http://localhost:5173/images/naruto/naruto-espalda.svg'),
(2, 'Sasuke Uchiha', 'Miembro del clan Uchiha.', 'http://localhost:5173/images/naruto/sasuke-frente.svg', 'http://localhost:5173/images/naruto/sasuke-espalda.svg'),
(3, 'Sakura Haruno', 'Ninja medica del equipo 7.', 'http://localhost:5173/images/naruto/sakura-frente.svg', 'http://localhost:5173/images/naruto/sakura-espalda.svg'),
(4, 'Kakashi Hatake', 'Maestro del equipo 7.', 'http://localhost:5173/images/naruto/kakashi-frente.svg', 'http://localhost:5173/images/naruto/kakashi-espalda.svg'),
(5, 'Itachi Uchiha', 'Ninja del clan Uchiha.', 'http://localhost:5173/images/naruto/itachi-frente.svg', 'http://localhost:5173/images/naruto/itachi-espalda.svg'),
(6, 'Hinata Hyuga', 'Miembro del clan Hyuga.', 'http://localhost:5173/images/naruto/hinata-frente.svg', 'http://localhost:5173/images/naruto/hinata-espalda.svg'),
(7, 'Gaara', 'Ninja de la arena.', 'http://localhost:5173/images/naruto/gaara-frente.svg', 'http://localhost:5173/images/naruto/gaara-espalda.svg'),
(8, 'Rock Lee', 'Especialista en taijutsu.', 'http://localhost:5173/images/naruto/rocklee-frente.svg', 'http://localhost:5173/images/naruto/rocklee-espalda.svg'),
(9, 'Madara Uchiha', 'Legendario miembro del clan Uchiha.', 'http://localhost:5173/images/naruto/madara-frente.svg', 'http://localhost:5173/images/naruto/madara-espalda.svg'),
(10, 'Jiraiya', 'Sannin legendario.', 'http://localhost:5173/images/naruto/jiraiya-frente.svg', 'http://localhost:5173/images/naruto/jiraiya-espalda.svg')
ON CONFLICT (id) DO NOTHING;

SELECT setval('personajes_id_seq', (SELECT MAX(id) FROM personajes));
