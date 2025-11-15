import { Request, Response } from 'express';
import * as productService from '../services/product.service';

export const getProducts = async (req: Request, res: Response) => {
  try {
    const products = await productService.findAllProducts();
    res.json(products);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  try {
    const product = await productService.findProductById(req.params.id);
    res.json(product);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const product = await productService.createProduct(req.body);
    res.status(201).json({ message: 'Producto creado exitosamente', product });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const product = await productService.updateProduct(req.params.id, req.body);
    res.json({ message: 'Producto actualizado exitosamente', product });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const updateProductStock = async (req: Request, res: Response) => {
  try {
    const { quantity } = req.body;
    const product = await productService.updateStock(req.params.id, quantity);
    res.json({ message: 'Stock actualizado exitosamente', product });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
