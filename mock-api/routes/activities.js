const express = require('express');
const fs = require('node:fs');
const path = require('node:path');
const types = require('../mock-data/activity-types.json');
const monitors = require('../mock-data/monitors.json');
const seedActivities = require('../mock-data/activities.json');

const router = express.Router();
const dataFile = path.join(__dirname, '..', 'mock-data', 'activities.json');
const today = (() => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
})();
const seedActivityIds = new Set(seedActivities.map((activity) => activity.id));
const activities = seedActivities.map((activity) => ({
  ...activity,
  date_start: activity.date_start.replace('$TODAY', today),
  date_end: activity.date_end.replace('$TODAY', today),
}));

const persistActivities = () => {
  const data = activities.map((activity) => {
    if (!seedActivityIds.has(activity.id)) return activity;
    return {
      ...activity,
      date_start: activity.date_start.replace(today, '$TODAY'),
      date_end: activity.date_end.replace(today, '$TODAY'),
    };
  });
  fs.writeFileSync(dataFile, `${JSON.stringify(data, null, 2)}\n`);
};

const hydrateActivity = (activity) => ({
  ...activity,
  activity_type: types.find((type) => type.id === activity.activity_type_id),
  monitors: activity.monitors_id.map((id) => monitors.find((monitor) => monitor.id === id)).filter(Boolean),
});

const validateActivity = (body, currentId = null) => {
  const type = types.find((item) => item.id === Number(body.activity_type_id));
  const selectedMonitors = Array.isArray(body.monitors_id)
    ? body.monitors_id.map(Number)
    : [];
  if (!type) return 'El tipo de actividad no existe.';
  if (selectedMonitors.length !== type['number-monitors']) {
    return `Esta actividad requiere ${type['number-monitors']} monitor(es).`;
  }
  if (new Set(selectedMonitors).size !== selectedMonitors.length
      || selectedMonitors.some((id) => !monitors.some((monitor) => monitor.id === id))) {
    return 'Selecciona monitores válidos y no repetidos.';
  }
  if (!body.date_start || !body.date_end || Number.isNaN(Date.parse(body.date_start)) || Number.isNaN(Date.parse(body.date_end))) {
    return 'La fecha de inicio y fin son obligatorias.';
  }
  const occupied = activities.some((item) =>
    item.id !== currentId && item.date_start === body.date_start,
  );
  if (occupied) return 'Ya existe una actividad en ese horario.';
  return null;
};

router.get('/activities', (req, res) => {
  const requestedDate = req.query.date;
  const result = activities
    .filter((activity) => !requestedDate || activity.date_start.slice(0, 10) === requestedDate)
    .map(hydrateActivity);
  return res.json(result);
});

router.post('/activities', (req, res) => {
  const validationError = validateActivity(req.body);
  if (validationError) return res.status(400).json({ error: validationError });
  const activity = {
    id: Math.max(0, ...activities.map((item) => item.id)) + 1,
    activity_type_id: Number(req.body.activity_type_id),
    monitors_id: req.body.monitors_id.map(Number),
    date_start: req.body.date_start,
    date_end: req.body.date_end,
  };
  activities.push(activity);
  persistActivities();
  return res.status(201).json(hydrateActivity(activity));
});

router.put('/activities/:id', (req, res) => {
  const activity = activities.find((item) => item.id === Number(req.params.id));
  if (!activity) return res.status(404).json({ error: 'No se encontró la actividad.' });
  const validationError = validateActivity(req.body, activity.id);
  if (validationError) return res.status(400).json({ error: validationError });
  Object.assign(activity, {
    activity_type_id: Number(req.body.activity_type_id),
    monitors_id: req.body.monitors_id.map(Number),
    date_start: req.body.date_start,
    date_end: req.body.date_end,
  });
  persistActivities();
  return res.json(hydrateActivity(activity));
});

router.delete('/activities/:id', (req, res) => {
  const index = activities.findIndex((item) => item.id === Number(req.params.id));
  if (index < 0) return res.status(404).json({ error: 'No se encontró la actividad.' });
  activities.splice(index, 1);
  persistActivities();
  return res.status(204).end();
});

module.exports = router;
module.exports.activities = activities;
module.exports.monitors = monitors;
