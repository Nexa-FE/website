/** pm2 配置：线上 Next 监听 8003，与 Nginx proxy_pass 一致 */
module.exports = {
  apps: [
    {
      name: 'website',
      script: 'npm',
      args: 'start',
      cwd: '/home/ubuntu/website',
      env: { PORT: 8003, NODE_ENV: 'production' },
    },
  ],
};
