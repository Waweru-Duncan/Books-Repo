import bcrypt from "bcryptjs";
import { type Context } from "hono";
import { getUserByEmailService } from './auth.service.js'; 
import * as authServices from "./auth.service.js";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv';

dotenv.config();

// Debug: Check if JWT_SECRET is available
console.log('🔐 Auth Controller - JWT_SECRET:', process.env.JWT_SECRET ? 'LOADED' : 'MISSING');

//type definition for user registration body
interface CreateUserRequest {
    username: string;
    email: string;
    password: string;
}

interface LoginRequest {
    email: string;
    password: string;
}

interface UserPayload {
    id: number;
    username: string;
    email: string;
}

//Register new user
export const createUser = async (c: Context) => {
    const body = await c.req.json() as CreateUserRequest;

    try {
        //check if user email exists
        const emailCheck = await getUserByEmailService(body.email);
        if (emailCheck !== null) {
            return c.json({ error: 'Email already exists 😟' }, 400);
        }

        //hash password
        const saltRounds = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync(body.password, saltRounds);
        body.password = hashedPassword;
        console.log(hashedPassword)

        //insert user with hashed password to DB
        const result = await authServices.createUserService(body.username, body.email, body.password);
        if (result === "Failed to register user") {
            return c.json({ error: result }, 500);
        }
        return c.json({ message: result }, 201);
    } catch (error: any) {
        console.error('Error creating user:', error);
        return c.json({ error: error.message }, 500);
    }
}

//Login user
export const loginUser = async (c: Context) => {
    const body = await c.req.json() as LoginRequest;
    try {
        // Debug: Check if JWT_SECRET is available
        console.log(' JWT_SECRET in login function:', process.env.JWT_SECRET ? 'LOADED' : 'MISSING');
        
        //check if user email exists
        const existingUser = await getUserByEmailService(body.email);
        if (existingUser === null) {
            return c.json({ error: 'Invalid email or password 😟' }, 400);
        }

        //check if password is correct
        const isPasswordValid = bcrypt.compareSync(body.password, existingUser.password);
        if (!isPasswordValid) {
            return c.json({ error: 'Invalid email or password 😟' }, 400);
        }

        //generate and return token

        //generate payload
        const payload: UserPayload = {
            id: existingUser.id,
            username: existingUser.username,
            email: existingUser.email
        };

        // TEMPORARY FIX: Use fallback secret if JWT_SECRET is missing
        const secretKey = process.env.JWT_SECRET || 'temporary-secret-key-for-development-32-chars-long';
        
        console.log('🔐 Using secret key for token generation');

        //generate token
        const token = jwt.sign(payload, secretKey, { expiresIn: '1h' });

        //prepare user info to return
        const userInfo: UserPayload = {
            id: existingUser.id,
            username: existingUser.username,
            email: existingUser.email
        };

        //return token and user info

        console.log('🔐 Using secret key for token generation', secretKey );
        return c.json({ message: 'Login successful 🎉', token: token, userInfo: userInfo }, 200);

    } catch (error: any) {
        console.error('Error logging in user:', error);
        return c.json({ error: error.message }, 500);
    }
}