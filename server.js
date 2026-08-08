const app = require("./app");
const sequelize = require("./config/database");
require("dotenv").config();
const user = require("../backend/model/user.model");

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
