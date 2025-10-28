import { db } from '../db.js';
import sql from 'mssql';

export class BookService {
  // Get all books
  async getAllBooks() {
    try {
      const pool = await db;
      const result = await pool.request()
        .query('SELECT * FROM books ORDER BY id');
      return result.recordset;
    } catch (error) {
      console.error('BookService - getAllBooks error:', error);
      throw new Error('Failed to fetch books from database');
    }
  }

  // Get book by ID
  async getBookById(id: number) {
    try {
      const pool = await db;
      const result = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT * FROM books WHERE id = @id');

      if (result.recordset.length === 0) {
        return null;
      }

      return result.recordset[0];
    } catch (error) {
      console.error('BookService - getBookById error:', error);
      throw new Error('Failed to fetch book from database');
    }
  }

  // Create new book
  async createBook(bookData: { title: string; author: string }) {
    try {
      const pool = await db;
      const result = await pool.request()
        .input('title', sql.NVarChar, bookData.title)
        .input('author', sql.NVarChar, bookData.author)
        .query(`
          INSERT INTO books (title, author)
          OUTPUT INSERTED.*
          VALUES (@title, @author)
        `);
      return result.recordset[0];
    } catch (error) {
      console.error('BookService - createBook error:', error);
      throw new Error('Failed to create book in database');
    }
  }

  // Update book
  async updateBook(id: number, bookData: { title: string; author: string }) {
    try {
      const pool = await db;
      const result = await pool.request()
        .input('id', sql.Int, id)
        .input('title', sql.NVarChar, bookData.title)
        .input('author', sql.NVarChar, bookData.author)
        .query(`
          UPDATE books
          SET title = @title, author = @author
          OUTPUT INSERTED.*
          WHERE id = @id
        `);

      if (result.recordset.length === 0) {
        return null;
      }

      return result.recordset[0];
    } catch (error) {
      console.error('BookService - updateBook error:', error);
      throw new Error('Failed to update book in database');
    }
  }

  // Delete book
  async deleteBook(id: number) {
    try {
      const pool = await db;
      const result = await pool.request()
        .input('id', sql.Int, id)
        .query('DELETE FROM books OUTPUT DELETED.* WHERE id = @id');

      if (result.recordset.length === 0) {
        return null;
      }

      return result.recordset[0];
    } catch (error) {
      console.error('BookService - deleteBook error:', error);
      throw new Error('Failed to delete book from database');
    }
  }

  // Get books count
  async getBooksCount() {
    try {
      const pool = await db;
      const result = await pool.request()
        .query('SELECT COUNT(*) as count FROM books');
      return result.recordset[0].count;
    } catch (error) {
      console.error('BookService - getBooksCount error:', error);
      throw new Error('Failed to get books count from database');
    }
  }
}