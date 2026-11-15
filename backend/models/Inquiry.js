import { DataTypes } from "sequelize";
import { sequelize } from "../db.js";

/* =====================================================
   Inquiry model - mirrors the `inquiries` table.
   Attribute names match the existing snake_case
   columns so API JSON output stays identical.
===================================================== */
export const Inquiry = sequelize.define(
  "Inquiry",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    inquiry_type: {
      type: DataTypes.ENUM(
        "project",
        "freelance",
        "consultation",
        "other",
        "whatsapp",
        "email",
        "phone"
      ),
      allowNull: false,
    },
    name: { type: DataTypes.STRING(150), allowNull: false },
    email: { type: DataTypes.STRING(150), allowNull: false },
    phone: { type: DataTypes.STRING(30), allowNull: true },
    company: { type: DataTypes.STRING(150), allowNull: true },

    project_type: { type: DataTypes.STRING(100), allowNull: true },
    technology: { type: DataTypes.STRING(100), allowNull: true },
    budget: { type: DataTypes.STRING(100), allowNull: true },
    timeline: { type: DataTypes.STRING(100), allowNull: true },

    work_type: { type: DataTypes.STRING(100), allowNull: true },
    duration: { type: DataTypes.STRING(100), allowNull: true },

    consultation_area: { type: DataTypes.STRING(100), allowNull: true },
    problem: { type: DataTypes.TEXT, allowNull: true },

    subject: { type: DataTypes.STRING(255), allowNull: true },
    message: { type: DataTypes.TEXT, allowNull: false },

    status: {
      type: DataTypes.ENUM("new", "read", "replied", "archived"),
      defaultValue: "new",
    },
    created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  },
  {
    tableName: "inquiries",
    timestamps: false,
    indexes: [
      { name: "idx_inquiry_type", fields: ["inquiry_type"] },
      { name: "idx_status", fields: ["status"] },
      { name: "idx_created_at", fields: ["created_at"] },
    ],
  }
);

export default Inquiry;
