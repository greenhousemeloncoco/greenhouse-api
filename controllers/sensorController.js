const db = require('../config/database');

exports.getLatest = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM sensor_data ORDER BY recorded_at DESC LIMIT 1'
    );
    res.json(rows[0] || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getHistory = async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM sensor_data ORDER BY recorded_at DESC LIMIT 100'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.postData = async (req, res) => {
  const { device_id, temperature, humidity, ph, tds } = req.body;
  try {
    await db.query(
      'INSERT INTO sensor_data (device_id, temperature, humidity, ph, tds) VALUES (?, ?, ?, ?, ?)',
      [device_id, temperature, humidity, ph, tds]
    );
    res.json({ message: 'Data saved successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
