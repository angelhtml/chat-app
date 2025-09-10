const express = require("express")
var cors = require('cors')
const app = express()
const http = require("http")
const { Server } = require("socket.io")
const port = 3002
const mongoose = require("mongoose");
const { Connect } = require("./lib/database");
const { MessageSchema } = require("./lib/schema/message")

app.use(express.json())
app.use(cors())
//app.use(express.static('public'))

//connect to database
Connect("chatapp")

const message = mongoose.model("message", MessageSchema);

const server = http.createServer(app)

const io = new Server(server, {
    cors: {
        origin: "http://localhost:3000",
        methods: ["GET","POST"]
    }
})

io.on("connection", (socket) => {
    console.log(`User connected : ${socket.id}`)

    //chat room
    socket.on("join_room", async (data) => {

        //find the room messages
        const get_messages = await message.find({room: data})
        //console.log("old: ", get_messages)
        

        console.log("join_room: ",data)
        socket.join(data)

        socket.emit("old_message", get_messages)
    })

    //get message from front
    socket.on("send_message", async (data) => {
        console.log("xxx: ",data)

        //save message
        await message.create({ 
            sender: data.sender,
            getter: data.to,
            content: data.message,
            room: data.room,
            date: Date.now()
        });

        //send message to show everyone in front
        socket.to(data.room).emit("receive_message", data)
    })

})



server.listen(port, function(){
    console.log(`socket is run on http://localhost:${port}`)
})
