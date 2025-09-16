import { DataTypes } from "sequelize";
import Db from "../config/db.js";

const Role = Db.define("role", {
  name_role: {
    type: DataTypes.STRING,
  },
});

export default Role;
