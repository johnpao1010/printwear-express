// src/services/product.service.ts
import Product, { ProductAttributes } from '../models/product.model';
import { Op } from 'sequelize';

export const findAllProducts = async () => {
  return await Product.findAll({
    include: ['categoria', 'usuario'],
    order: [['fecha_creacion', 'DESC']]
  });
};

export const findProductById = async (id: string | number) => {
  const product = await Product.findByPk(id, {
    include: ['categoria', 'usuario']
  });
  
  if (!product) {
    throw new Error('Producto no encontrado');
  }
  
  return product;
};

export const createProduct = async (productData: Omit<ProductAttributes, 'id_producto' | 'fecha_creacion' | 'fecha_actualizacion'>) => {
  // Verificar que la categoría existe
  if (productData.id_categoria) {
    const category = await Product.sequelize?.models.Category.findByPk(productData.id_categoria);
    if (!category) {
      throw new Error('Categoría no encontrada');
    }
  }

  // Verificar que el usuario existe
  if (productData.id_usuario) {
    const user = await Product.sequelize?.models.User.findByPk(productData.id_usuario);
    if (!user) {
      throw new Error('Usuario no encontrado');
    }
  }

  return await Product.create(productData);
};

export const updateProduct = async (id: string | number, productData: Partial<ProductAttributes>) => {
  const product = await Product.findByPk(id);
  if (!product) {
    throw new Error('Producto no encontrado');
  }

  // Verificar que la categoría existe si se está actualizando
  if (productData.id_categoria) {
    const category = await Product.sequelize?.models.Category.findByPk(productData.id_categoria);
    if (!category) {
      throw new Error('Categoría no encontrada');
    }
  }

  return await product.update(productData);
};

export const deleteProduct = async (id: string | number) => {
  const product = await Product.findByPk(id);
  if (!product) {
    throw new Error('Producto no encontrado');
  }

  await product.destroy();
  return { message: 'Producto eliminado exitosamente' };
};

export const updateStock = async (id: string | number, quantity: number): Promise<Product> => {
  const product = await Product.findByPk(id);
  if (!product) {
    throw new Error('Producto no encontrado');
  }

  const currentStock = product.getDataValue('stock');
  const newStock = currentStock + quantity;
  
  if (newStock < 0) {
    throw new Error('Stock insuficiente');
  }

  // Usar update para evitar problemas de concurrencia
  const [_, [updatedProduct]] = await Product.update(
    { stock: newStock },
    { where: { id_producto: id }, returning: true }
  );

  return updatedProduct;
};

export const checkStock = async (productId: string | number, requiredQuantity: number): Promise<boolean> => {
  const product = await Product.findByPk(productId);
  if (!product) {
    throw new Error('Producto no encontrado');
  }
  
  return product.getDataValue('stock') >= requiredQuantity;
};

export const decreaseStock = async (productId: string | number, quantity: number): Promise<boolean> => {
  return updateStock(productId, -quantity)
    .then(() => true)
    .catch(() => false);
};

export const increaseStock = async (productId: string | number, quantity: number): Promise<boolean> => {
  return updateStock(productId, Math.abs(quantity))
    .then(() => true)
    .catch(() => false);
};