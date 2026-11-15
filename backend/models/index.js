import { sequelize } from "../db.js";
import { Inquiry } from "./Inquiry.js";
import { Admin } from "./Admin.js";

// Importing this file registers all models on the sequelize
// instance so `sequelize.sync()` creates every table at once.
export { sequelize, Inquiry, Admin };
