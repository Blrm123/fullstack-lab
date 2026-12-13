
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/taskdb');

const Task = mongoose.model('Task', {
  title: String,
  description: String
});

app.get('/tasks', async (req, res) =>
  res.send(await Task.find())
);

app.post('/tasks', async (req, res) =>
  res.send(await Task.create(req.body))
);

app.delete('/tasks/:id', async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

app.listen(3000);
