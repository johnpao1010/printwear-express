import { Request, Response } from 'express';
import * as authService from '../services/auth.service';

export const register = async (req: Request, res: Response) => {
  try {
    const user = await authService.register(req, res);
    res.status(201).json({ message: 'Usuario registrado exitosamente', user });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const result = await authService.login(req, res);
    res.json(result);
  } catch (error: any) {
    res.status(401).json({ error: error.message });
  }
};
