const path = require('path');
const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();

const DB_DIR = path.join(__dirname, '..', '..', 'database');
const DB_PATH = path.join(DB_DIR, 'data.db');

// Garante que o diretório do DB exista
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

// Abre conexão
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('Erro ao abrir banco SQLite:', err.message);
  } else {
    console.log('Conectado ao banco SQLite em', DB_PATH);
  }
});

// Cria tabela se não existir
const init = () => {
  const createTableSQL = `
  CREATE TABLE IF NOT EXISTS cards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    imageUrl TEXT,
    price REAL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  CREATE INDEX IF NOT EXISTS idx_cards_category ON cards (category);
  `;

  db.exec(createTableSQL, (err) => {
    if (err) {
      console.error('Erro ao executar migrations:', err.message);
    } else {
      console.log('Migrations aplicadas com sucesso.');
    }
  });
};

module.exports = { db, init };
