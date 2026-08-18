require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path'); 
const userRoutes = require('./routes/userRoutes.js');
const emailRoutes = require('./routes/emailRoutes.js');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors())
app.use(express.json());

app.use('/api', userRoutes);
app.use('/api', emailRoutes);


app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
  if (req.path.startsWith('/api')) {
    return next();
  }
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
})