const express = require('express');

const app = express();
const VERSION = process.env.APP_VERSION || 'dev';

app.get('/', (req, res) => {
res.json({ message: 'Bonjour depuis Azure ! (modifié via PR)', version: VERSION });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;
