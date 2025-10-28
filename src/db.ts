import sql from 'mssql';
import dotenv from 'dotenv';

dotenv.config();

// SQL Server configuration using environment variables
const config = {
  server: process.env.DB_SERVER || 'KIMANI-TECH',
  database: process.env.DB_NAME || 'libraryDB',
  user: process.env.DB_USERNAME || 'sa',
  password: process.env.DB_PASSWORD || 'Kim@39063533#',
  options: {
    enableArithAbort: process.env.DB_ENABLE_ARITH_ABORT === 'true',
    trustServerCertificate: process.env.DB_TRUST_SERVER_CERTIFICATE === 'true',
    encrypt: false, // Disable SSL encryption for development
  },
  pool: {
    max: parseInt(process.env.DB_POOL_MAX || '10'),
    min: parseInt(process.env.DB_POOL_MIN || '0'),
    idleTimeoutMillis: parseInt(process.env.DB_POOL_IDLE_TIMEOUT || '30000')
  }
};

// Create connection pool
const poolPromise = new sql.ConnectionPool(config)
  .connect()
  .then(pool => {
    console.log('Successfully connected to database');
    return pool;
  })
  .catch(err => {
    console.error('Database connection failed:', err);
    throw err;
  });

export { sql, poolPromise as db };