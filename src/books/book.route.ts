import { Hono } from 'hono'
import { 
  getAllBooks, 
  getBookById, 
  createBook, 
  updateBook, 
  deleteBook, 
  getBooksCount 
} from './book.controller.ts'

const bookRoutes = new Hono()

// Get all books
bookRoutes.get('/books', (c) => getAllBooks(c))

// Get book by ID
bookRoutes.get('/books/:id', (c) => getBookById(c))

// Create a new book
bookRoutes.post('/books', (c) => createBook(c))

// Update book by ID
bookRoutes.put('/books/:id', (c) => updateBook(c))

// Delete book by ID
bookRoutes.delete('/books/:id', (c) => deleteBook(c))

// Get books count
bookRoutes.get('/books-count', (c) => getBooksCount(c))

export default bookRoutes