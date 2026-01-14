import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const Chat = sequelize.define('Chat', 
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },
        
        sender_id: {
            type: DataTypes.UUID,
            allowNull: false
        },

        receiver_id: {
            type: DataTypes.UUID,
            allowNull: false
        },

        message: {
            type: DataTypes.TEXT,
            allowNull: false
        },

        read: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        }
    }
)