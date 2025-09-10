const express = require("express")
var cors = require('cors')
const app = express()
const chalk = require ('chalk');
const { Connect } = require("./lib/database");
const { CreateUser } = require("./lib/services/createuser");
const { CheckUser } = require("./lib/services/checkuser");
const { GetUsers } = require("./lib/services/getusers");
const { CreateContact } = require("./lib/services/createcontact");
const port = 3001
require("./chatserver")

app.use(express.json())
app.use(cors())
//app.use(express.static('public'))

//connect to database
Connect("chatapp")

app.post("/signup", CreateUser)

app.get("/checkuser", CheckUser)

app.get("/getusers", GetUsers)

app.post("/createcontact", CreateContact)

console.warn(
    //chalk.bgHex("#000").bgHex("#f0f").bold("/signup ", "post")
    "\nPOST","/signup ",
    "\nPOST","/createcontact",
    "\nGET","/checkuser",
    "\nGET", "/getusers"
)

app.listen(port, function(){
    console.log(chalk.cyanBright(`server is run on http://localhost:${port} `))
})
