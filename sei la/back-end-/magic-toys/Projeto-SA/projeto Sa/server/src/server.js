const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { init } = require('./db');
const cardsRoutes = require('./routes/cards');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Inicializa DB e migrations
init();

// Rotas
app.use('/api/cards', cardsRoutes);

// Healthcheck simples
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`API rodando em http://localhost:${PORT}`);
});
