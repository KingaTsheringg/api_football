const express = require('express');
const cors = require('cors');
require('dotenv').config();

const playersRoutes = require('./routes/players');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Football API running ⚽' });
});

app.use('/players', playersRoutes);

// Vercel export
module.exports = app;

// Local run
if (process.env.NODE_ENV !== 'production') {
  const PORT = 3333;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}