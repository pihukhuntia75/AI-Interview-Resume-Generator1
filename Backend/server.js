const dns = require('dns');
require("dotenv").config()
const app = require("./src/app")
const connectToDB = require("./src/config/database")

dns.setServers(['1.1.1.1', '1.0.0.1']);
connectToDB()

dns.setServers(['1.1.1.1', '1.0.0.1']);


app.listen(3000, () => {
    console.log("Server is running on port 3000")
})