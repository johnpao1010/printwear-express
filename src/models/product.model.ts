// src/models/product.model.ts
import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';
import Category from './category.model';
import User from './user.model';

// Definir la interfaz para los atributos del producto
export interface IProductAttributes {
    id_producto?: number;
    nombre_producto: string;
    descripcion: string | null;
    precio: number;
    stock: number;
    imagen_url: string | null;
    id_categoria: number;
    id_usuario: number;
    fecha_creacion?: Date;
    fecha_actualizacion?: Date;
}

// Atributos opcionales para la creación (id_producto, fechas son opcionales)
interface IProductCreationAttributes extends Optional<IProductAttributes, 'id_producto' | 'fecha_creacion' | 'fecha_actualizacion'> {}

class Product extends Model<IProductAttributes, IProductCreationAttributes> implements IProductAttributes {
    public id_producto!: number;
    public nombre_producto!: string;
    public descripcion!: string | null;
    public precio!: number;
    public stock!: number;
    public imagen_url!: string | null;
    public id_categoria!: number;
    public id_usuario!: number;
    public readonly fecha_creacion!: Date;
    public readonly fecha_actualizacion!: Date;
}

Product.init(
    {
        id_producto: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        nombre_producto: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        descripcion: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        precio: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false,
        },
        stock: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0,
        },
        imagen_url: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        id_categoria: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'categorias',
                key: 'id_categoria',
            }
        },
        id_usuario: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'usuarios',
                key: 'id_usuario',
            }
        }
    },
    {
        sequelize,
        tableName: 'productos',
        timestamps: true,
        underscored: true,
        createdAt: 'fecha_creacion',
        updatedAt: 'fecha_actualizacion'
    }
);

// Definir relaciones
Product.belongsTo(Category, {
    foreignKey: 'id_categoria',
    as: 'categoria'
});

Product.belongsTo(User, {
    foreignKey: 'id_usuario',
    as: 'usuario'
});

export type ProductAttributes = IProductAttributes;
export type ProductCreationAttributes = IProductCreationAttributes;

export default Product;