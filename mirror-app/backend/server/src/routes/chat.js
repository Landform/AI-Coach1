import { Router } from 'express';
import { query } from '../db.js';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

// Start new conversation
router.post('/conversation', async (req, res) => {
  try {
    const userId = req.user.userId;

    const result = await query(
      'INSERT INTO conversations (user_id) VALUES ($1) RETURNING id, started_at',
      [userId]
    );

    // Increment conversation count
    await query(
      'UPDATE user_progress SET conversation_count = conversation_count + 1 WHERE user_id = $1',
      [userId]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Start conversation error:', err);
    res.status(500).json({ error: 'Failed to start conversation' });
  }
});

// Save message
router.post('/message', async (req, res) => {
  try {
    const userId = req.user.userId;
    const { conversationId, role, content, insightFlag } = req.body;

    // Validate required fields
    if (!conversationId || !role || !content) {
      return res.status(400).json({ error: 'conversationId, role, and content are required' });
    }

    // Validate role
    if (role !== 'user' && role !== 'assistant') {
      return res.status(400).json({ error: 'role must be "user" or "assistant"' });
    }

    // Verify conversation ownership
    const conv = await query(
      'SELECT id FROM conversations WHERE id = $1 AND user_id = $2',
      [conversationId, userId]
    );

    if (conv.rows.length === 0) {
      return res.status(403).json({ error: 'Access denied to this conversation' });
    }

    const result = await query(
      'INSERT INTO messages (conversation_id, role, content, insight_flag) VALUES ($1, $2, $3, $4) RETURNING id, created_at',
      [conversationId, role, content, insightFlag || false]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Save message error:', err);
    res.status(500).json({ error: 'Failed to save message' });
  }
});

// Get conversation history
router.get('/conversation/:id', async (req, res) => {
  try {
    const userId = req.user.userId;
    const conversationId = req.params.id;

    // Verify ownership
    const conv = await query(
      'SELECT id FROM conversations WHERE id = $1 AND user_id = $2',
      [conversationId, userId]
    );

    if (conv.rows.length === 0) {
      return res.status(404).json({ error: 'Conversation not found' });
    }

    const messages = await query(
      'SELECT id, role, content, insight_flag, created_at FROM messages WHERE conversation_id = $1 ORDER BY created_at ASC',
      [conversationId]
    );

    res.json({ messages: messages.rows });
  } catch (err) {
    console.error('Get conversation error:', err);
    res.status(500).json({ error: 'Failed to get conversation' });
  }
});

// List recent conversations
router.get('/conversations', async (req, res) => {
  try {
    const userId = req.user.userId;
    const limit = Math.min(parseInt(req.query.limit) || 20, 50);

    const result = await query(`
      SELECT c.id, c.started_at, c.summary, c.themes,
             (SELECT content FROM messages WHERE conversation_id = c.id ORDER BY created_at DESC LIMIT 1) as last_message
      FROM conversations c
      WHERE c.user_id = $1
      ORDER BY c.started_at DESC
      LIMIT $2
    `, [userId, limit]);

    res.json({ conversations: result.rows });
  } catch (err) {
    console.error('List conversations error:', err);
    res.status(500).json({ error: 'Failed to list conversations' });
  }
});

export default router;