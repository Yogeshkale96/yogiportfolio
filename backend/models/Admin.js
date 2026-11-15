import { DataTypes } from "sequelize";
import { sequelize } from "../db.js";

/* =====================================================
   Admin model - mirrors the `admins` table.
===================================================== */
export const Admin = sequelize.define(
  "Admin",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    username: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    password_hash: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  },
  {
    tableName: "admins",
    timestamps: false,
  }
);

export default Admin;
