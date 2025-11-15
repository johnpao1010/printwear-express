// src/models/category.model.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';
import Product from './product.model';

// Definir la interfaz para los atributos de la categoría
export interface ICategoryAttributes {
    id_categoria?: number;
    nombre: string;
    descripcion: string | null;
    imagen_url: string | null;
    fecha_creacion?: Date;
    fecha_actualizacion?: Date;
}

// Atributos opcionales para la creación
interface ICategoryCreationAttributes extends Optional<ICategoryAttributes, 'id_categoria' | 'fecha_creacion' | 'fecha_actualizacion'> {}

class Category extends Model<ICategoryAttributes, ICategoryCreationAttributes> implements ICategoryAttributes {
    public id_categoria!: number;
    public nombre!: string;
    public descripcion!: string | null;
    public imagen_url!: string | null;
    public readonly fecha_creacion!: Date;
    public readonly fecha_actualizacion!: Date;
}

Category.init(
    {
        id_categoria: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        nombre: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        descripcion: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        imagen_url: {
            type: DataTypes.STRING,
            allowNull: true,
        }
    },
    {
        sequelize,
        tableName: 'categorias',
        timestamps: true,
        underscored: true,
        createdAt: 'fecha_creacion',
        updatedAt: 'fecha_actualizacion'
    }
);


export type CategoryAttributes = ICategoryAttributes;
export type CategoryCreationAttributes = ICategoryCreationAttributes;

export default Category;