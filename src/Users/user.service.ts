import { db } from '../db.js';
import sql from 'mssql';

export class UserService {
  // Get all users
  async getAllUsers() {
    try {
      const pool = await db;
      const result = await pool.request()
        .query('SELECT id, username, email, created_at FROM Users ORDER BY id');
      return result.recordset;
    } catch (error) {
      console.error('UserService - getAllUsers error:', error);
      throw new Error('Failed to fetch users from database');
    }
  }

  // Get user by ID
  async getUserById(id: number) {
    try {
      const pool = await db;
      const result = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT id, username, email, created_at FROM Users WHERE id = @id');

      if (result.recordset.length === 0) {
        return null;
      }

      return result.recordset[0];
    } catch (error) {
      console.error('UserService - getUserById error:', error);
      throw new Error('Failed to fetch user from database');
    }
  }

  // Create new user
  async createUser(userData: { username: string; email: string; password: string }) {
    try {
      const pool = await db;
      const result = await pool.request()
        .input('username', sql.NVarChar, userData.username)
        .input('email', sql.NVarChar, userData.email)
        .input('password', sql.NVarChar, userData.password)
        .query(`
          INSERT INTO Users (username, email, password)
          OUTPUT INSERTED.id, INSERTED.username, INSERTED.email, INSERTED.created_at
          VALUES (@username, @email, @password)
        `);
      return result.recordset[0];
    } catch (error) {
      console.error('UserService - createUser error:', error);
      throw new Error('Failed to create user in database');
    }
  }

  // Update user
  async updateUser(id: number, userData: { username: string; email: string; password: string }) {
    try {
      const pool = await db;
      const result = await pool.request()
        .input('id', sql.Int, id)
        .input('username', sql.NVarChar, userData.username)
        .input('email', sql.NVarChar, userData.email)
        .input('password', sql.NVarChar, userData.password)
        .query(`
          UPDATE Users
          SET username = @username, email = @email, password = @password
          OUTPUT INSERTED.id, INSERTED.username, INSERTED.email, INSERTED.created_at
          WHERE id = @id
        `);

      if (result.recordset.length === 0) {
        return null;
      }

      return result.recordset[0];
    } catch (error) {
      console.error('UserService - updateUser error:', error);
      throw new Error('Failed to update user in database');
    }
  }

  // Delete user
  async deleteUser(id: number) {
    try {
      const pool = await db;
      const result = await pool.request()
        .input('id', sql.Int, id)
        .query('DELETE FROM Users OUTPUT DELETED.id, DELETED.username, DELETED.email WHERE id = @id');

      if (result.recordset.length === 0) {
        return null;
      }

      return result.recordset[0];
    } catch (error) {
      console.error('UserService - deleteUser error:', error);
      throw new Error('Failed to delete user from database');
    }
  }
}