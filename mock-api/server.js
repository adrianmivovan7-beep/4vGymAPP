const express = require('express');
const cors = require('cors');
const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());
app.use('/api', require('./routes/monitors'));
app.use('/api', require('./routes/activity-types'));
app.use('/api', require('./routes/activities'));

app.get('/', (req, res) => {
  res.json({ name: '4vGym MockAPI', status: 'ok', endpoints: ['/api/activities', '/api/activity-types', '/api/monitors'] });
});

app.listen(PORT, () => {
  console.log(`4vGym MockAPI disponible en http://localhost:${PORT}`);
});
