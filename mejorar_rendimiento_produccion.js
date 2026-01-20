// Optimizaciones de Node.js para producción
// cluster.js - Utilizar múltiples núcleos
const cluster = require('cluster');
const os = require('os');

if (cluster.isMaster) {
  const numCPUs = os.cpus().length;

  console.log(`Master ${process.pid} is running`);
  console.log(`Forking ${numCPUs} workers...`);

  // Crear worker por CPU
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  cluster.on('exit', (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died`);
    cluster.fork(); // Reiniciar worker
  });
} else {
  // Código del worker
  const app = require('./app');
  app.listen(3000);
}