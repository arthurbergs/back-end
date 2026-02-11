const { db } = require('../db');

const allowedCategories = ['meninas', 'mais-vendidos', 'meninos', 'bebes'];

function isValidCategory(category) {
  return allowedCategories.includes(category);
}

function createCard({ category, title, description = null, imageUrl = null, price = null }) {
  return new Promise((resolve, reject) => {
    if (!isValidCategory(category)) {
      return reject(new Error(`Categoria inválida. Use uma das seguintes: ${allowedCategories.join(', ')}`));
    }
    if (!title) {
      return reject(new Error('title é obrigatório'));
    }
    const sql = `INSERT INTO cards (category, title, description, imageUrl, price) VALUES (?, ?, ?, ?, ?)`;
    const params = [category, title, description, imageUrl, price];
    db.run(sql, params, function (err) {
      if (err) return reject(err);
      resolve({ id: this.lastID, category, title, description, imageUrl, price });
    });
  });
}

function getCards({ category } = {}) {
  return new Promise((resolve, reject) => {
    let sql = 'SELECT * FROM cards';
    const params = [];
    if (category) {
      if (!isValidCategory(category)) {
        return reject(new Error(`Categoria inválida. Use uma das seguintes: ${allowedCategories.join(', ')}`));
      }
      sql += ' WHERE category = ?';
      params.push(category);
    }
    sql += ' ORDER BY createdAt DESC, id DESC';

    db.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
}

function getCardById(id) {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM cards WHERE id = ?';
    db.get(sql, [id], (err, row) => {
      if (err) return reject(err);
      if (!row) return resolve(null);
      resolve(row);
    });
  });
}

function updateCard(id, fields) {
  return new Promise((resolve, reject) => {
    const allowed = ['category', 'title', 'description', 'imageUrl', 'price'];
    const keys = Object.keys(fields).filter((k) => allowed.includes(k));
    if (keys.length === 0) {
      return reject(new Error('Nenhum campo válido para atualizar.'));
    }

    if (fields.category && !isValidCategory(fields.category)) {
      return reject(new Error(`Categoria inválida. Use uma das seguintes: ${allowedCategories.join(', ')}`));
    }

    const sets = keys.map((k) => `${k} = ?`).join(', ');
    const params = keys.map((k) => fields[k]);
    params.push(id);

    const sql = `UPDATE cards SET ${sets} WHERE id = ?`;
    db.run(sql, params, function (err) {
      if (err) return reject(err);
      if (this.changes === 0) return resolve(null);
      getCardById(id).then(resolve).catch(reject);
    });
  });
}

function deleteCard(id) {
  return new Promise((resolve, reject) => {
    const sql = 'DELETE FROM cards WHERE id = ?';
    db.run(sql, [id], function (err) {
      if (err) return reject(err);
      resolve(this.changes > 0);
    });
  });
}

module.exports = {
  allowedCategories,
  isValidCategory,
  createCard,
  getCards,
  getCardById,
  updateCard,
  deleteCard,
};
