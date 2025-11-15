import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';
import bcrypt from 'bcryptjs';

// Define interface for User instance methods
interface UserInstance extends Model {
    id_usuario: number;
    email: string;
    contrasena: string;
    nombre: string;
    apellido: string | null;
    telefono: string | null;
    direccion: string | null;
    rol: 'admin' | 'cliente';
    ultimo_acceso: Date | null;
    activo: boolean;
    fecha_creacion: Date;
    fecha_actualizacion: Date;
    validarContrasena: (contrasena: string) => Promise<boolean>;
}

const User = sequelize.define<UserInstance>('User', {
    id_usuario: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    contrasena: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    apellido: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    telefono: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    direccion: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    rol: {
        type: DataTypes.ENUM('admin', 'cliente'),
        defaultValue: 'cliente',
        allowNull: false,
    },
    ultimo_acceso: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    activo: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
        allowNull: false,
    }
}, {
    tableName: 'usuarios',
    timestamps: true,
    underscored: true,
    createdAt: 'fecha_creacion',
    updatedAt: 'fecha_actualizacion',
    hooks: {
        beforeCreate: async (user: any) => {
            if (user.contrasena) {
                user.contrasena = await bcrypt.hash(user.contrasena, 10);
            }
        },
        beforeUpdate: async (user: any) => {
            if (user.changed('contrasena')) {
                user.contrasena = await bcrypt.hash(user.contrasena, 10);
            }
        }
    }
});

export default User;
