const express = require('express');
const fs = require('node:fs');
const path = require('node:path');
const activitiesRoute = require('./activities');

const { activities, monitors } = activitiesRoute;

const router = express.Router();
const dataFile = path.join(__dirname, '..', 'mock-data', 'monitors.json');
const persistMonitors = () => {
  fs.writeFileSync(dataFile, `${JSON.stringify(monitors, null, 2)}\n`);
};

router.get('/monitors', (req, res) => res.json(monitors));

router.post('/monitors', (req, res) => {
  const { name, email, phone, photo = null } = req.body;
  if (![name, email, phone].every((value) => typeof value === 'string' && value.trim())) {
    return res.status(400).json({ error: 'Nombre, correo y teléfono son obligatorios.' });
  }
  const monitor = {
    id: Math.max(0, ...monitors.map((item) => item.id)) + 1,
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    photo,
  };
  monitors.push(monitor);
  persistMonitors();
  return res.status(201).json(monitor);
});

router.put('/monitors/:id', (req, res) => {
  const monitor = monitors.find((item) => item.id === Number(req.params.id));
  if (!monitor) return res.status(404).json({ error: 'No se encontró el monitor.' });
  const { name, email, phone, photo = null } = req.body;
  if (![name, email, phone].every((value) => typeof value === 'string' && value.trim())) {
    return res.status(400).json({ error: 'Nombre, correo y teléfono son obligatorios.' });
  }
  Object.assign(monitor, { name: name.trim(), email: email.trim(), phone: phone.trim(), photo });
  persistMonitors();
  return res.json(monitor);
});

router.delete('/monitors/:id', (req, res) => {
  const index = monitors.findIndex((item) => item.id === Number(req.params.id));
  if (index < 0) return res.status(404).json({ error: 'No se encontró el monitor.' });
  if (activities.some((activity) => activity.monitors_id.includes(monitors[index].id))) {
    return res.status(409).json({ error: 'No se puede eliminar un monitor asignado a una actividad.' });
  }
  monitors.splice(index, 1);
  persistMonitors();
  return res.status(204).end();
});

module.exports = router;
