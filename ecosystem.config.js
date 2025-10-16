module.exports = {
  apps: [
    {
      name: 'backend',
      cwd: './backend-express',
      script: 'app.js',
      env: { NODE_ENV: 'production', PORT: 4000 }
    },
    {
      name: 'frontend',
      cwd: './frontend-next',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3000',
      env: { NODE_ENV: 'production' }
    }
  ]
};