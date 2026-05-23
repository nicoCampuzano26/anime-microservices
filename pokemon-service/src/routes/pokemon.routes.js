const express = require('express');
const router = express.Router();
const controller = require('../controllers/pokemon.controller');

/**
 * @swagger
 * components:
 *   schemas:
 *     Personaje:
 *       type: object
 *       required:
 *         - nombre
 *         - imagen_frente
 *         - imagen_espalda
 *       properties:
 *         id:
 *           type: integer
 *         nombre:
 *           type: string
 *         descripcion:
 *           type: string
 *         imagen_frente:
 *           type: string
 *         imagen_espalda:
 *           type: string
 */

/**
 * @swagger
 * /api/pokemon:
 *   get:
 *     summary: Lista todos los personajes Pokemon
 *     responses:
 *       200:
 *         description: Lista de personajes
 */
router.get('/', controller.getAllPokemon);

/**
 * @swagger
 * /api/pokemon/{id}:
 *   get:
 *     summary: Obtiene un personaje Pokemon por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Personaje encontrado
 *       404:
 *         description: Personaje no encontrado
 */
router.get('/:id', controller.getPokemonById);

/**
 * @swagger
 * /api/pokemon:
 *   post:
 *     summary: Crea un personaje Pokemon
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Personaje'
 *     responses:
 *       201:
 *         description: Personaje creado
 */
router.post('/', controller.createPokemon);
router.put('/:id', controller.updatePokemon);
router.delete('/:id', controller.deletePokemon);

module.exports = router;
