// src/services/category.service.ts
import Category, { CategoryCreationAttributes } from '../models/category.model';

export const findAll = async () => {
  return await Category.findAll({
    order: [['nombre', 'ASC']]
  });
};

export const findById = async (id: string | number) => {
  const category = await Category.findByPk(id);
  
  if (!category) {
    throw new Error('Categoría no encontrada');
  }
  
  return category;
};

export const create = async (categoryData: Omit<CategoryCreationAttributes, 'id_categoria' | 'fecha_creacion' | 'fecha_actualizacion'>) => {
  return await Category.create({
    nombre: categoryData.nombre,
    descripcion: categoryData.descripcion,
    imagen_url: categoryData.imagen_url
  });
};

export const update = async (id: string | number, updateData: { 
  nombre?: string; 
  descripcion?: string | null; 
  imagen_url?: string | null;
}) => {
  const category = await Category.findByPk(id);
  
  if (!category) {
    throw new Error('Categoría no encontrada');
  }

  return await category.update(updateData);
};

export const deleteCategory = async (id: string | number) => {
  const category = await Category.findByPk(id);
  
  if (!category) {
    throw new Error('Categoría no encontrada');
  }

  await category.destroy();
  return { message: 'Categoría eliminada exitosamente' };
};