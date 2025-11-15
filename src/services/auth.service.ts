import { Request, Response } from 'express';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import User from '../models/user.model';
import dotenv from 'dotenv';

dotenv.config();

export const register = async (req: Request, res: Response) => {
    const { nombre, email, contrasena } = req.body;
    
    try {
        // Verificar si el usuario ya existe
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'El correo electrónico ya está en uso' });
        }

        // Crear el nuevo usuario
        const hashedPassword = await bcrypt.hash(contrasena, 10);
        const user = await User.create({ 
            nombre, 
            email, 
            contrasena: hashedPassword,
            rol: 'cliente'
        });

        // Generar token
        const token = jwt.sign(
            { 
                id: user.id_usuario, 
                email: user.email,
                nombre: user.nombre,
                rol: user.rol 
            },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '1h' }
        );

        // Obtener datos del usuario sin la contraseña
        const userData = user.get({ plain: true });
        delete userData.contrasena;

        res.status(201).json({ 
            message: 'Usuario registrado exitosamente', 
            user: userData,
            token 
        });
    } catch (error) {
        console.error('Error en el registro:', error);
        res.status(500).json({ error: 'Error al registrar el usuario' });
    }
};

export const login = async (req: Request, res: Response) => {
    const { email, contrasena } = req.body;
    
    try {
        // Buscar usuario por email
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        // Verificar contraseña
        const isPasswordValid = await bcrypt.compare(contrasena, user.contrasena);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Credenciales inválidas' });
        }

        // Actualizar último acceso
        await user.update({ ultimo_acceso: new Date() });

        // Generar token
        const token = jwt.sign(
            { 
                id: user.id_usuario, 
                email: user.email,
                nombre: user.nombre,
                rol: user.rol 
            },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '1h' }
        );

        // Obtener datos del usuario sin la contraseña
        const userData = user.get({ plain: true });
        delete userData.contrasena;

        res.json({ 
            message: 'Inicio de sesión exitoso', 
            user: userData,
            token 
        });
    } catch (error) {
        console.error('Error en el inicio de sesión:', error);
        res.status(500).json({ error: 'Error al iniciar sesión' });
    }
};
