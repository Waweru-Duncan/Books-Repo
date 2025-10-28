import { type Context } from "hono"
import { UserService } from './user.service.js'

// Instantiate the UserService
const userService = new UserService();

// Get all users
export const getAllUsers = async (c: Context) => {
    try {
        const result = await userService.getAllUsers()
        return c.json(result)
    } catch (error) {
        console.error('getAllUsers error:', error);
        return c.json({ error: 'Failed to fetch users from database' }, 500)
    }
}

// Get user by ID
export const getUserById = async (c: Context) => {
    try {
        const id = parseInt(c.req.param('id'))
        const result = await userService.getUserById(id)

        if (!result) {
            return c.json({ error: 'User not found' }, 404)
        }

        return c.json(result)
    } catch (error) {
        console.error('getUserById error:', error);
        return c.json({ error: 'Failed to fetch user from database' }, 500)
    }
}

// Create new user
export const createUser = async (c: Context) => {
    try {
        const body = await c.req.json() as { username: string; email: string; password: string }
        
        if (!body.username || !body.email || !body.password) {
            return c.json({ error: 'Username, email and password are required' }, 400)
        }

        const result = await userService.createUser(body)
        return c.json(result, 201)
    } catch (error) {
        console.error('createUser error:', error);
        return c.json({ error: 'Failed to create user in database' }, 500)
    }
}

// Update user by ID
export const updateUser = async (c: Context) => {
    try {
        const id = parseInt(c.req.param('id'))
        const body = await c.req.json() as { username: string; email: string; password: string }

        const result = await userService.updateUser(id, body)

        if (!result) {
            return c.json({ error: 'User not found' }, 404)
        }

        return c.json(result)
    } catch (error) {
        console.error('updateUser error:', error);
        return c.json({ error: 'Failed to update user in database' }, 500)
    }
}

// Delete user by ID
export const deleteUser = async (c: Context) => {
    try {
        const id = parseInt(c.req.param('id'))
        const result = await userService.deleteUser(id)

        if (!result) {
            return c.json({ error: 'User not found' }, 404)
        }

        return c.json({ message: 'User deleted successfully' })
    } catch (error) {
        console.error('deleteUser error:', error);
        return c.json({ error: 'Failed to delete user from database' }, 500)
    }
}