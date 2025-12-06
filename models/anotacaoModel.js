import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

const Anotacao = sequelize.define(
    "Anotacao",
    {
        id_anotacao: {
            type: DataTypes.STRING,
            primaryKey: true,
            autoIncrement: true,     
            allowNull: true       
        },

        descricao: {
            type: DataTypes.STRING,
            allowNull: false
        },

        data_criacao: {
            type: DataTypes.DATE,
            allowNull: false

        },

        data_finalizacao: {
            type: DataTypes.DATE,
            allowNull: true

        },

        id_usuario: {
            type: DataTypes.STRING,
            autoIncrement: false,            
            allowNull: true

        },

        finalizada: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false
        }       

    },
    {
        tableName: "tb_anotacao",
        timestamps: false
    }
);

export default Anotacao;

