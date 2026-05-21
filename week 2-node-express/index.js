const express = require('express');
const dotenv = require('dotenv');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); 


app.get('/', (req, res) => {
  res.send('My Week 2 API!');
});


app.post('/user', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).send('Missing name or email');
  }
  res.send(`Hello, ${name}!`);
});


app.get('/user/:id', (req, res) => {
  res.send(`User ${req.params.id} profile`);
});


app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
