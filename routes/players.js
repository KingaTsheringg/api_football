const express = require('express');
const router = express.Router();
const db = require('../db');

// GET ALL
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM players');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET BY ID
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM players WHERE id = ?', [req.params.id]);

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Player not found' });
    }

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE
router.post('/', async (req, res) => {
  const { name, club, position, image_url, goals } = req.body;

  try {
    const [result] = await db.query(
      'INSERT INTO players (name, club, position, image_url, goals) VALUES (?, ?, ?, ?, ?)',
      [name, club, position, image_url, goals || 0]
    );

    res.status(201).json({ id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  const { name, club, position, image_url, goals } = req.body;

  try {
    await db.query(
      'UPDATE players SET name=?, club=?, position=?, image_url=?, goals=? WHERE id=?',
      [name, club, position, image_url, goals, req.params.id]
    );

    res.json({ message: 'Player updated' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM players WHERE id=?', [req.params.id]);
    res.json({ message: 'Player deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ⭐ UPDATE GOALS (SPECIAL)
router.put('/:id/goal', async (req, res) => {
  const { goals } = req.body;

  try {
    await db.query(
      'UPDATE players SET goals = goals + ? WHERE id=?',
      [goals, req.params.id]
    );

    res.json({ message: 'Goal added ⚽' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;