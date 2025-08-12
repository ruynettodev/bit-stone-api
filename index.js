require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const booksRoutes = require('./routes/books');
const usersRoutes = require('./routes/users');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('MONGODB_URI não está definida no .env');
  process.exit(1);
}

mongoose.connect(MONGODB_URI, {
  // opções modernas do mongoose são padrão nas versões mais novas
}).then(() => {
  console.log('Conectado ao MongoDB Atlas');
}).catch(err => {
  console.error('Erro ao conectar ao MongoDB', err);
});

app.use('/auth', authRoutes);
app.use('/books', booksRoutes);
app.use('/users', usersRoutes);

app.get('/', (req, res) => {
  res.json({ ok: true, message: 'API Livros funcionando' });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
