const mqtt = require('mqtt');
const db = require('./database');

const BROKER = 'mqtt://broker.hivemq.com';
const TOPIC = 'greenhouse/sensor/data';

const client = mqtt.connect(BROKER);

client.on('connect', () => {
  console.log('MQTT connected to broker');
  client.subscribe(TOPIC, (err) => {
    if (!err) console.log(`Subscribed to ${TOPIC}`);
  });
});

client.on('message', async (topic, message) => {
  try {
    const data = JSON.parse(message.toString());
    const { device_id, temperature, humidity, ph, tds } = data;
    await db.query(
      'INSERT INTO sensor_data (device_id, temperature, humidity, ph, tds) VALUES (?, ?, ?, ?, ?)',
      [device_id, temperature, humidity, ph, tds]
    );
    console.log('Data saved:', data);
  } catch (err) {
    console.error('MQTT message error:', err.message);
  }
});

client.on('error', (err) => {
  console.error('MQTT error:', err.message);
});

module.exports = client;