import { type Context } from "hono"
import { db } from '../db.ts';
import sql from 'mssql';

// Get all books
export const getAllBooks = async (c: Context) => {
    try {
        const pool = await db;
        const result = await pool.request()
            .query('SELECT * FROM books ORDER BY id');
        
        return c.json(result.recordset)
    } catch (error) {
        console.error('getAllBooks error:', error);
        return c.json({ error: 'Failed to fetch books from database' }, 500)
    }
}

// Get book by ID
export const getBookById = async (c: Context) => {
    try {
        const id = parseInt(c.req.param('id'))
        const pool = await db;
        const result = await pool.request()
            .input('id', sql.Int, id)
            .query('SELECT * FROM books WHERE id = @id');

        if (result.recordset.length === 0) {
            return c.json({ error: 'Book not found' }, 404)
        }

        return c.json(result.recordset[0])
    } catch (error) {
        console.error('getBookById error:', error);
        return c.json({ error: 'Failed to fetch book from database' }, 500)
    }
}

// Create new book
export const createBook = async (c: Context) => {
    try {
        const body = await c.req.json() as { title: string; author: string }
        
        if (!body.title || !body.author) {
            return c.json({ error: 'Title and author are required' }, 400)
        }

        const pool = await db;
        const result = await pool.request()
            .input('title', sql.NVarChar, body.title)
            .input('author', sql.NVarChar, body.author)
            .query(`
                INSERT INTO books (title, author)
                OUTPUT INSERTED.*
                VALUES (@title, @author)
            `);

        return c.json(result.recordset[0], 201)
    } catch (error) {
        console.error('createBook error:', error);
        return c.json({ error: 'Failed to create book in database' }, 500)
    }
}

// Update book by ID
export const updateBook = async (c: Context) => {
    try {
        const id = parseInt(c.req.param('id'))
        const body = await c.req.json() as { title: string; author: string }

        const pool = await db;
        const result = await pool.request()
            .input('id', sql.Int, id)
            .input('title', sql.NVarChar, body.title)
            .input('author', sql.NVarChar, body.author)
            .query(`
                UPDATE books
                SET title = @title, author = @author
                OUTPUT INSERTED.*
                WHERE id = @id
            `);

        if (result.recordset.length === 0) {
            return c.json({ error: 'Book not found' }, 404)
        }

        return c.json(result.recordset[0])
    } catch (error) {
        console.error('updateBook error:', error);
        return c.json({ error: 'Failed to update book in database' }, 500)
    }
}

// Delete book by ID
export const deleteBook = async (c: Context) => {
    try {
        const id = parseInt(c.req.param('id'))
        const pool = await db;
        const result = await pool.request()
            .input('id', sql.Int, id)
            .query('DELETE FROM books OUTPUT DELETED.* WHERE id = @id');

        if (result.recordset.length === 0) {
            return c.json({ error: 'Book not found' }, 404)
        }

        return c.json({ message: 'Book deleted successfully' })
    } catch (error) {
        console.error('deleteBook error:', error);
        return c.json({ error: 'Failed to delete book from database' }, 500)
    }
}

// Get books count
export const getBooksCount = async (c: Context) => {
    try {
        const pool = await db;
        const result = await pool.request()
            .query('SELECT COUNT(*) as count FROM books');
        
        return c.json({ count: result.recordset[0].count })
    } catch (error) {
        console.error('getBooksCount error:', error);
        return c.json({ error: 'Failed to get books count' }, 500)
    }
}
 