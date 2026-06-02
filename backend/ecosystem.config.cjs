module.exports = {
  apps: [
    {
      name: "nyanchwa-church-backend",
      script: "./server.js",
      instances: "max",
      exec_mode: "cluster",
      env: {
        NODE_ENV: "production",
      },
      max_memory_restart: "1G",
      merge_logs: true,
      autorestart: true,
      watch: false,
    },
  ],
};
