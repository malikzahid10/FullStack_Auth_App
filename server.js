const app = require("./app");
const sequelize = require("./config/database");
require("dotenv").config();

PORT = process.env.PORT;

app.listen(PORT, async () => {
  try {
    await sequelize.authenticate();
    console.log(`Application Start On Port : ${PORT}`);
  } catch (error) {
    console.log("Unable to Connect to Database", error);
  }
});
