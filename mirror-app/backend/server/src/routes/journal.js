import { Router } from 'express';
import { query } from '../db.js';

const router = Router();

// Create or update journal entry (upsert by date)
router.post('/entry', async (req, res) => {
  try {
    const userId = req.user.userId;
    const { date, content, reflection } = req.body;

    if (!date || !content) {
      return res.status(400).json({ error: 'date and content are required' });
    }

    // Validate date format (YYYY-MM-DD)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ error: 'date must be in YYYY-MM-DD format' });
    }

    const result = await query(
      `INSERT INTO journal_entries (user_id, date, content, reflection)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (user_id, date)
       DO UPDATE SET content = $3, reflection = $4, updated_at = CURRENT_TIMESTAMP
       RETURNING id, date, content, reflection, created_at, updated_at`,
      [userId, date, content, reflection || null]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Save journal entry error:', err);
    res.status(500).json({ error: 'Failed to save journal entry' });
  }
});

// List journal entries with pagination
router.get('/entries', async (req, res) => {
  try {
    const userId = req.user.userId;
    const limit = Math.min(parseInt(req.query.limit) || 30, 100);
    const offset = parseInt(req.query.offset) || 0;

    const result = await query(
      `SELECT id, date, content, reflection, created_at, updated_at
       FROM journal_entries
       WHERE user_id = $1
       ORDER BY date DESC
       LIMIT $2 OFFSET $3`,
      [userId, limit, offset]
    );

    // Get total count for pagination
    const countResult = await query(
      'SELECT COUNT(*) FROM journal_entries WHERE user_id = $1',
      [userId]
    );

    res.json({
      entries: result.rows,
      total: parseInt(countResult.rows[0].count),
      limit,
      offset
    });
  } catch (err) {
    console.error('List journal entries error:', err);
    res.status(500).json({ error: 'Failed to list journal entries' });
  }
});

// Get specific entry by date
router.get('/entry/:date', async (req, res) => {
  try {
    const userId = req.user.userId;
    const { date } = req.params;

    // Validate date format
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ error: 'date must be in YYYY-MM-DD format' });
    }

    const result = await query(
      `SELECT id, date, content, reflection, created_at, updated_at
       FROM journal_entries
       WHERE user_id = $1 AND date = $2`,
      [userId, date]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Entry not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Get journal entry error:', err);
    res.status(500).json({ error: 'Failed to get journal entry' });
  }
});

// Delete entry by date
router.delete('/entry/:date', async (req, res) => {
  try {
    const userId = req.user.userId;
    const { date } = req.params;

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ error: 'date must be in YYYY-MM-DD format' });
    }

    const result = await query(
      'DELETE FROM journal_entries WHERE user_id = $1 AND date = $2 RETURNING id',
      [userId, date]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Entry not found' });
    }

    res.json({ success: true });
  } catch (err) {
    console.error('Delete journal entry error:', err);
    res.status(500).json({ error: 'Failed to delete journal entry' });
  }
});

export default router;
