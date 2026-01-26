const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Pool } = require('pg');

const app = express();
const port = 3000; // Та хүссэн портоо ашиглаж болно

// Middleware
app.use(cors());
app.use(bodyParser.json());

// PostgreSQL холболтын тохиргоо (Өөрийнхөөрөө засаарай)
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'your_database_name',
  password: 'your_password',
  port: 5432,
});

// Жишээ API зам
app.get('/', (req, res) => {
  res.send('Компьютер засварын веб системийн сервер ажиллаж байна!');
});

// Серверийг асаах
app.listen(port, () => {
  console.log(`Сервер http://localhost:${port} дээр аслаа`);
});