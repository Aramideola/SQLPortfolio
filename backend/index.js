const express = require('express');
const mongoose = require('mongoose');
const projectsRouter = require('./routes/projects');
const usersRouter = require('./routes/users');
const updatesRouter = require('./routes/updates');

const app = express();
const port = 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/api/projects', projectsRouter);
app.use('/api/users', usersRouter);
app.use('/api/updates', updatesRouter);

// Database connection
mongoose.connect('mongodb://localhost/kwara-projects', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB...'))
  .catch(err => console.error('Could not connect to MongoDB...', err));

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
