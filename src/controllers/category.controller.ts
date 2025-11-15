import { Request, Response } from 'express';
import * as categoryService from '../services/category.service';

export const getCategories = async (req: Request, res: Response) => {
  try {
    const categories = await categoryService.findAll();
    res.json(categories);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getCategoryById = async (req: Request, res: Response) => {
  try {
    const category = await categoryService.findById(req.params.id);
    res.json(category);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
};

export const createCategory = async (req: Request, res: Response) => {
  try {
    const category = await categoryService.create(req.body);
    res.status(201).json({ message: 'Categoría creada exitosamente', category });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const updateCategory = async (req: Request, res: Response) => {
  try {
    const category = await categoryService.update(req.params.id, req.body);
    res.json({ message: 'Categoría actualizada exitosamente', category });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
