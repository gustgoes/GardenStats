const { createProxyMiddleware } = require('http-proxy-middleware');

// Middleware de proxy genérico para um hotel específico
const createHotelProxy = (hotel) => {
  return createProxyMiddleware({
    target: `https://origins.habbo.${hotel}`,
    changeOrigin: true,
    pathRewrite: (path, req) => {
      // Remove o prefixo do hotel da URL para a requisição final
      // Ex: /api/com.br/public/users -> /public/users
      return path.replace(`/api/${hotel}`, '');
    },
    onProxyReq: (proxyReq, req, res) => {
      proxyReq.setHeader('Host', `origins.habbo.${hotel}`);
    },
    logLevel: 'debug', // Adiciona logs detalhados para depuração
  });
};

module.exports = function(app) {
  // Cria um proxy para cada hotel
  app.use('/api/com.br', createHotelProxy('com.br'));
  app.use('/api/com', createHotelProxy('com'));
  app.use('/api/es', createHotelProxy('es'));
};