const {setServers} = require("dns/promises")
setServers(["8.8.4.4","8.8.8.8"])
const app = require("./app.js");
app.set("query parser","extended")
const connectDB = require("./config/connectDB.js");

connectDB()

const port = process.env.PORT || 5000

app.listen(port , () => {
    console.log(`Server is Running at port ${port}`);
})