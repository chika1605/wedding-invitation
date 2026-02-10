/**
 * Локальный сервер: раздаёт сайт и сохраняет ответы гостей в guests.json
 * Запуск: node server.js  →  открыть http://localhost:3000
 */
const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const GUESTS_FILE = path.join(__dirname, 'guests.json');

app.use(express.json());
app.use(express.static(__dirname));

// Сохранить ответ гостя в файл
app.post('/api/rsvp', (req, res) => {
  const { name, attend, comment } = req.body || {};
  if (!name || !attend) {
    return res.status(400).json({ ok: false, error: 'Укажите имя и ответ' });
  }

  const guest = {
    name: String(name).trim(),
    attend: attend === 'yes' ? 'yes' : 'no',
    comment: String(comment || '').trim(),
    date: new Date().toISOString()
  };

  let list = [];
  try {
    if (fs.existsSync(GUESTS_FILE)) {
      const data = fs.readFileSync(GUESTS_FILE, 'utf8');
      list = JSON.parse(data);
    }
  } catch (e) {
    list = [];
  }

  list.push(guest);

  try {
    fs.writeFileSync(GUESTS_FILE, JSON.stringify(list, null, 2), 'utf8');
  } catch (e) {
    return res.status(500).json({ ok: false, error: 'Не удалось сохранить' });
  }

  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log('Сайт: http://localhost:' + PORT);
  console.log('Ответы гостей сохраняются в guests.json');
});
