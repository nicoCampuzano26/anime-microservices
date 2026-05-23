CREATE DATABASE IF NOT EXISTS pokemon_db;
USE pokemon_db;

CREATE TABLE IF NOT EXISTS personajes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  imagen_frente TEXT NOT NULL,
  imagen_espalda TEXT NOT NULL
);

INSERT INTO personajes (nombre, descripcion, imagen_frente, imagen_espalda) VALUES
('Pikachu', 'Pokemon electrico.', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/25.png'),
('Charmander', 'Pokemon tipo fuego.', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/4.png'),
('Bulbasaur', 'Pokemon tipo planta y veneno.', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/1.png'),
('Squirtle', 'Pokemon tipo agua.', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/7.png'),
('Mewtwo', 'Pokemon legendario de tipo psiquico.', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/150.png', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/150.png'),
('Lucario', 'Pokemon tipo lucha y acero.', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/448.png', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/448.png'),
('Eevee', 'Pokemon evolutivo de tipo normal.', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/133.png', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/133.png'),
('Snorlax', 'Pokemon grande de tipo normal.', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/143.png', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/143.png'),
('Gengar', 'Pokemon tipo fantasma y veneno.', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/94.png', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/94.png'),
('Charizard', 'Pokemon tipo fuego y volador.', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png', 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/6.png');
