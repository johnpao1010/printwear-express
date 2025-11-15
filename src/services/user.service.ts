import User from '../models/user.model';
import { Op } from 'sequelize';

interface UserAttributes {
  id_user: number;
  email: string;
  password: string;
  nombre: string;
  apellido: string;
  telefono?: string;
  direccion?: string;
  rol: 'admin' | 'usuario';
  fecha_creacion: Date;
  fecha_actualizacion: Date;
}

export const findAll = async () => {
  return await User.findAll({
    attributes: { exclude: ['password'] },
    order: [['fecha_creacion', 'DESC']]
  });
};

export const findById = async (id: string | number) => {
  const user = await User.findByPk(id, {
    attributes: { exclude: ['password'] }
  });
  
  if (!user) {
    throw new Error('Usuario no encontrado');
  }
  
  return user;
};

export const findByEmail = async (email: string) => {
  return await User.findOne({
    where: { email },
    attributes: { include: ['password'] }
  });
};

export const create = async (userData: Omit<UserAttributes, 'id_user' | 'fecha_creacion' | 'fecha_actualizacion'>) => {
  // Verificar si el email ya está en uso
  const existingUser = await User.findOne({ where: { email: userData.email } });
  if (existingUser) {
    throw new Error('El correo electrónico ya está en uso');
  }

  return await User.create(userData);
};

export const update = async (id: string | number, updateData: Partial<UserAttributes>) => {
  const user = await User.findByPk(id);
  
  if (!user) {
    throw new Error('Usuario no encontrado');
  }

  // No permitir actualizar la contraseña a través de este método
  if (updateData.password) {
    delete updateData.password;
  }

  // Verificar si se está actualizando el email y si ya existe
  if (updateData.email && updateData.email !== (user as any).email) {
    const existingUser = await User.findOne({ 
      where: { 
        email: updateData.email,
        id_user: { [Op.ne]: id }
      } 
    });
    
    if (existingUser) {
      throw new Error('El correo electrónico ya está en uso');
    }
  }

  await (user as any).update(updateData);
  
  // Devolver usuario sin la contraseña
  const { password, ...userWithoutPassword } = (user as any).get({ plain: true });
  return userWithoutPassword;
};

export const deleteUser = async (id: string | number) => {
  const user = await User.findByPk(id);
  
  if (!user) {
    throw new Error('Usuario no encontrado');
  }

  await (user as any).destroy();
  return { message: 'Usuario eliminado exitosamente' };
};

export const updatePassword = async (id: string | number, newPassword: string) => {
  const user = await User.findByPk(id);
  
  if (!user) {
    throw new Error('Usuario no encontrado');
  }

  (user as any).password = newPassword;
  await (user as any).save();
  
  return { message: 'Contraseña actualizada exitosamente' };
};
