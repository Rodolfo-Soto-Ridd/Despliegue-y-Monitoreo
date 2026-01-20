// PM2 para gestión de procesos
// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'my-app',
    script: './bin/www',
    instances: 'max', // Una instancia por CPU
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'development',
      PORT: 3000
    },
    env_production: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true,
    watch: false,
    max_memory_restart: '1G',
    restart_delay: 4000,
    autorestart: true
  }]
};

// Comandos PM2
// pm2 start ecosystem.config.js --env production
// pm2 monit
// pm2 logs
// pm2 reload ecosystem.config.js
// pm2 stop ecosystem.config.js