import { Router } from 'express';
import { query } from '../db.js';

const router = Router();

// Save birth data + chart + profile
router.post('/profile', async (req, res) => {
  try {
    const userId = req.user.userId;
    const { birthData, chart, profile } = req.body;

    // Start transaction
    const client = await (await import('../db.js')).pool.connect();
    
    try {
      await client.query('BEGIN');

      // Upsert birth data
      await client.query(`
        INSERT INTO birth_data (user_id, birth_date, birth_time, place, latitude, longitude, timezone)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        ON CONFLICT (user_id) DO UPDATE SET
          birth_date = $2, birth_time = $3, place = $4, latitude = $5, longitude = $6, timezone = $7
      `, [userId, birthData.date, birthData.time, birthData.place, birthData.latitude, birthData.longitude, birthData.timezone]);

      // Upsert chart
      await client.query(`
        INSERT INTO birth_charts (user_id, lagna, lagna_lord, moon_sign, sun_sign, nakshatra, nakshatra_pada, raw_data)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
        ON CONFLICT (user_id) DO UPDATE SET
          lagna = $2, lagna_lord = $3, moon_sign = $4, sun_sign = $5, nakshatra = $6, nakshatra_pada = $7, raw_data = $8
      `, [userId, chart.lagna, chart.lagnaLord, chart.moonSign, chart.sunSign, chart.nakshatra, chart.nakshatraPada, JSON.stringify(chart)]);

      // Upsert profile
      await client.query(`
        INSERT INTO personality_profiles (user_id, profile_data)
        VALUES ($1, $2)
        ON CONFLICT (user_id) DO UPDATE SET
          profile_data = $2, updated_at = CURRENT_TIMESTAMP
      `, [userId, JSON.stringify(profile)]);

      await client.query('COMMIT');
      
      res.json({ success: true });
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  } catch (err) {
    console.error('Save profile error:', err);
    res.status(500).json({ error: 'Failed to save profile' });
  }
});

// Get user profile
router.get('/profile', async (req, res) => {
  try {
    const userId = req.user.userId;

    const profileResult = await query(
      'SELECT profile_data FROM personality_profiles WHERE user_id = $1',
      [userId]
    );

    const progressResult = await query(
      'SELECT * FROM user_progress WHERE user_id = $1',
      [userId]
    );

    const chartResult = await query(
      'SELECT * FROM birth_charts WHERE user_id = $1',
      [userId]
    );

    if (profileResult.rows.length === 0) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    res.json({
      profile: profileResult.rows[0].profile_data,
      progress: progressResult.rows[0] || {},
      chart: chartResult.rows[0] || {},
    });
  } catch (err) {
    console.error('Get profile error:', err);
    res.status(500).json({ error: 'Failed to get profile' });
  }
});

// Update progress
router.patch('/progress', async (req, res) => {
  try {
    const userId = req.user.userId;
    const { avatarXP, insightMoment } = req.body;

    if (avatarXP !== undefined) {
      await query(`
        UPDATE user_progress 
        SET avatar_xp = avatar_xp + $1,
            avatar_level = CASE WHEN avatar_xp + $1 >= avatar_level * 100 THEN avatar_level + 1 ELSE avatar_level END,
            last_active = CURRENT_DATE
        WHERE user_id = $2
      `, [avatarXP, userId]);
    }

    if (insightMoment) {
      await query(`
        UPDATE user_progress 
        SET insight_moments = insight_moments + 1
        WHERE user_id = $1
      `, [userId]);
    }

    res.json({ success: true });
  } catch (err) {
    console.error('Update progress error:', err);
    res.status(500).json({ error: 'Failed to update progress' });
  }
});

export default router;