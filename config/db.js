import { Sequelize } from "sequelize";

const Db = new Sequelize('auth_node', 'root', '', {
  host: 'localhost',
  dialect: 'mysql'
});

export default Db