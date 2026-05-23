const db = require('../config/db');

const getAllPokemon = async (_req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM personajes ORDER BY id ASC');
    res.json(rows);
  } catch (error) {
  console.error('ERROR MYSQL:', error);

  res.status(500).json({
    message: 'Error al obtener personajes Pokemon',
    error: error.message || error.sqlMessage || error.code || JSON.stringify(error)
  });
}
};

const getPokemonById = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM personajes WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'Personaje no encontrado' });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener personaje Pokemon', error: error.message });
  }
};

const createPokemon = async (req, res) => {
  try {
    const { nombre, descripcion, imagen_frente, imagen_espalda } = req.body;
    if (!nombre || !imagen_frente || !imagen_espalda) {
      return res.status(400).json({ message: 'nombre, imagen_frente e imagen_espalda son obligatorios' });
    }
    const [result] = await db.query(
      'INSERT INTO personajes (nombre, descripcion, imagen_frente, imagen_espalda) VALUES (?, ?, ?, ?)',
      [nombre, descripcion || '', imagen_frente, imagen_espalda]
    );
    res.status(201).json({ id: result.insertId, nombre, descripcion, imagen_frente, imagen_espalda });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear personaje Pokemon', error: error.message });
  }
};

const updatePokemon = async (req, res) => {
  try {
    const { nombre, descripcion, imagen_frente, imagen_espalda } = req.body;
    const [result] = await db.query(
      'UPDATE personajes SET nombre = ?, descripcion = ?, imagen_frente = ?, imagen_espalda = ? WHERE id = ?',
      [nombre, descripcion, imagen_frente, imagen_espalda, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Personaje no encontrado' });
    res.json({ id: Number(req.params.id), nombre, descripcion, imagen_frente, imagen_espalda });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar personaje Pokemon', error: error.message });
  }
};

const deletePokemon = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM personajes WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Personaje no encontrado' });
    res.json({ message: 'Personaje eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar personaje Pokemon', error: error.message });
  }
};

module.exports = { getAllPokemon, getPokemonById, createPokemon, updatePokemon, deletePokemon };
