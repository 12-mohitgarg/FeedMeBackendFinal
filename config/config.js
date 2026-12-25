require('dotenv').config();

const dbConfig = {
  username: 'admin',
  password: 'dXGAeG8fZKyAV7dsAlXu',
  database: 'feedme',
  host: 'database-1.cfku8e2a2l17.ap-south-1.rds.amazonaws.com',
  port: 3306,
  dialect: 'mysql',
  logging: false,
  timezone: '+05:30',
};

const config = {
  development: dbConfig,
  test: {
    username: process.env.DB_TEST_USERNAME,
    password: process.env.DB_TEST_PASSWORD === 'null' ? null : process.env.DB_TEST_PASSWORD,
    database: process.env.DB_TEST_DATABASE,
    host: process.env.DB_TEST_HOST,
    dialect: process.env.DB_TEST_DIALECT,
  },
  production: dbConfig,
};

module.exports = config;
