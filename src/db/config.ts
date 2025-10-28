import sql from 'mssql';
import dotenv from 'dotenv';

dotenv.config();

const config = {
  // server: process.env.DB_SERVER,
  // database: process.env.DB_NAME,
  // user: process.env.DB_USERNAME,
  // password: process.env.DB_PASSWORD,


  server: process.env.DB_SERVER || 'KIMANI-TECH',
  database: process.env.DB_NAME || 'libraryDB',
  user: process.env.DB_USERNAME || 'sa',
  password: process.env.DB_PASSWORD || '123456789',
  options: {
    enableArithAbort: true,
    trustServerCertificate: true,
    encrypt: false,
  },
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000
  }
};

// Create and connect to the database
const dbPromise = new sql.ConnectionPool(config)
  .connect()
  .then(pool => {
    console.log('✅ Successfully connected to SQL Server database');
    return pool;
  })
  .catch(err => {
    console.error('❌ Database connection failed:', err);
    throw err;
  });

export default dbPromise;
export { sql };