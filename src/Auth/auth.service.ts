import db from '../db/config.js';
import { sql } from '../db/config.js';

//Register user
export const createUserService = async (username: string, email: string, password: string): Promise<string> => {
  try {
    const pool = await db;
    const request = pool.request();
    
    const result = await request
      .input('username', sql.NVarChar, username)
      .input('email', sql.NVarChar, email)
      .input('password', sql.NVarChar, password)
      .query('INSERT INTO users (username, email, password) OUTPUT INSERTED.* VALUES (@username, @email, @password)');
    
    return result.rowsAffected[0] === 1 ? "User Registered successfully 🎊" : "Failed to register user";
  } catch (error: any) {
    console.error('Error in createUserService:', error);
    throw new Error(error.message);
  }
}

export const getUserByEmailService = async (email: string): Promise<any> => {
  try {
    const pool = await db;
    const request = pool.request();
    
    const result = await request
      .input('email', sql.NVarChar, email)
      .query('SELECT id, username, email, password, created_at FROM users WHERE email = @email');
    
    console.log('Database result:', result.recordset);
    
    if (result.recordset.length === 0) {
      return null;
    }
    
    const user = result.recordset[0];
    console.log('Found user:', user);
    
    return user;
  } catch (error: any) {
    console.error('Error in getUserByEmailService:', error);
    throw new Error(error.message);
  }
}