const { spawn } = require('node:child_process');
const path = require('node:path');

const services = [
  {
    name: 'MockAPI',
    script: path.join(__dirname, '..', 'mock-api', 'server.js'),
  },
  {
    name: 'Angular',
    script: require.resolve('@angular/cli/bin/ng.js'),
    args: ['serve', ...process.argv.slice(2)],
  },
];

let stopping = false;
const children = services.map((service) => {
  const child = spawn(process.execPath, [service.script, ...(service.args ?? [])], {
    stdio: 'inherit',
  });

  child.on('error', (error) => {
    console.error(`${service.name} no pudo iniciarse: ${error.message}`);
    stop(1);
  });

  child.on('exit', (code, signal) => {
    if (stopping) return;
    if (code !== 0) {
      console.error(`${service.name} terminó con ${signal ? `la señal ${signal}` : `el código ${code}`}.`);
    }
    stop(code ?? 1);
  });

  return child;
});

function stop(exitCode) {
  if (stopping) return;
  stopping = true;
  process.exitCode = exitCode;
  for (const child of children) {
    if (child.exitCode === null && child.signalCode === null) {
      child.kill();
    }
  }
}

process.on('SIGINT', () => stop(130));
process.on('SIGTERM', () => stop(143));
