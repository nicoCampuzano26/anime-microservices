const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Pokemon Service API',
      version: '1.0.0',
      description: 'Microservicio Node.js + MySQL para personajes Pokemon'
    },
    servers: [{ url: 'http://localhost:3001' }]
  },
  apis: ['./src/routes/*.js']
};

module.exports = swaggerJsdoc(options);
