const model = require('../models/cardModel');

function handleError(res, err) {
  res.status(400).json({ error: err.message || 'Erro na requisição' });
}

async function create(req, res) {
  try {
    const card = await model.createCard(req.body);
    res.status(201).json(card);
  } catch (err) {
    handleError(res, err);
  }
}

async function list(req, res) {
  try {
    const { category } = req.query;
    const cards = await model.getCards({ category });
    res.json(cards);
  } catch (err) {
    handleError(res, err);
  }
}

async function getById(req, res) {
  try {
    const { id } = req.params;
    const card = await model.getCardById(id);
    if (!card) return res.status(404).json({ error: 'Card não encontrado' });
    res.json(card);
  } catch (err) {
    handleError(res, err);
  }
}

async function update(req, res) {
  try {
    const { id } = req.params;
    const updated = await model.updateCard(id, req.body);
    if (!updated) return res.status(404).json({ error: 'Card não encontrado' });
    res.json(updated);
  } catch (err) {
    handleError(res, err);
  }
}

async function remove(req, res) {
  try {
    const { id } = req.params;
    const ok = await model.deleteCard(id);
    if (!ok) return res.status(404).json({ error: 'Card não encontrado' });
    res.status(204).send();
  } catch (err) {
    handleError(res, err);
  }
}

module.exports = { create, list, getById, update, remove };
