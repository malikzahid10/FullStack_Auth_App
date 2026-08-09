const app = require("./app");
const user = require("./model/user.model");
const role = require("./model/role.model");
const permission = require("./model/permission.model");
const sequelize = require("./config/database");
require("dotenv").config();

PORT = process.env.PORT;

app.listen(PORT, async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log(`Application Start On Port : ${PORT}`);
  } catch (error) {
    console.log("Unable to Connect to Database", error);
  }
});
