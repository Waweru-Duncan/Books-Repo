import { Hono } from 'hono'
import { 
  getAllUsers, 
  getUserById, 
  createUser, 
  updateUser, 
  deleteUser 
} from './user.controller.js'

const userRoutes = new Hono()

// Get all users
userRoutes.get('/users', getAllUsers)

// Get user by ID
userRoutes.get('/users/:id', getUserById)

// Create a new user
userRoutes.post('/users', createUser)

// Update user by ID
userRoutes.put('/users/:id', updateUser)

// Delete user by ID
userRoutes.delete('/users/:id', deleteUser)

export default userRoutes