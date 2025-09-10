import { useEffect, useState } from "react";
import io from "socket.io-client";
const socket = io.connect("http://localhost:3002")
import { Routes, Route, useParams } from 'react-router-dom';

export default function Chat({userinfo,userslist}){
    const { room_id,getter } = useParams();

    const [message, setMessage] = useState("")
    const [messageReceived, setMessageReceived] = useState([])
    const [oldMessage, setOldMessage] = useState([])

    const [room, setRoom] = useState("")
    const [sender, setSender] = useState("")
    const [to, setTo] = useState("")

    useEffect(() => {
        setRoom(room_id)
        setSender(localStorage.getItem("user_id"))
        setTo(getter)
        JoinRoom()
    },[room])

    const SendMassage = () => {
        socket.emit("send_message", {message, room, sender, to})
        setMessageReceived(messageReceived => [...messageReceived, {message, room, sender, to}]);
        //clear the input after send the message
        setMessage("")
    }


    const JoinRoom = () => {
        
        if(room !== ""){
            socket.emit("join_room", room)

            //get old messages in same room
            socket.on("old_message", (data) => {
                setOldMessage(data);
            })
        }
    }

    useEffect(() => {
        socket.on("receive_message", (data) => {
            setMessageReceived(messageReceived => [...messageReceived, data]);
            //console.log("data: ",messageReceived)
        })
    },[socket])


    //use friend information
    const [friendName, setFriendName] = useState()
    useEffect(() => {
        //console.log(userslist)
        if(userslist){
            userslist.map(i => {
                if(i.user_id == getter){
                    setFriendName(i.name)
                }
            })
        }
    },[userslist])

    return(
        <div className="">
            <div className="pt-8 w-full"></div>
            <div style={{height:"80vh",overflow:"auto", marginBottom:"0rem",display:"flex",flexDirection:"column-reverse"}} className="message_container">
                <div style={{display:"flex",flexDirection:"column",padding:"0 15px"}}>
                {/* list of old messages */}
                {oldMessage && oldMessage.map(i => 
                        <div key={i._id} className="flex flex-col">
                            {i.sender == localStorage.getItem("user_id") 
                                ? 
                                <div className="min-w-24 max-w-36 mt-4 bg-purple-500 flex flex-col p-1 rounded-md"><h3 className="font-bold">{userinfo?.username}</h3><p className="px-4">{i.content}</p></div>
                                : 
                                <div className="min-w-24 max-w-36 mt-4 bg-purple-300 flex flex-col p-1 rounded-md"><h3 className="font-bold">{friendName}</h3><p className="px-4">{i.content}</p></div>
                            }
                        </div>
                )}

                {/* load new messages */}
                {messageReceived && messageReceived.map((i, index) => (
                    <div key={index}>
                            {i.sender == localStorage.getItem("user_id") 
                                ? 
                                <div className="min-w-24 max-w-36 mt-4 bg-purple-500 flex flex-col p-1 rounded-md"><h3 className="font-bold">{userinfo?.username}</h3><p className="px-4">{i.message}</p></div>
                                :
                                <div className="min-w-24 max-w-36 mt-4 bg-purple-300 flex flex-col p-1 rounded-md"><h3 className="font-bold">{friendName}</h3><p>{i.message}</p></div>
                            }
                    </div>
                ))}
                </div>
            </div>

            <div className="fixed bottom-0 w-full">
                <div className="flex">
                    <input value={message} className="h-10 w-full" onChange={(e) => setMessage(e.target.value)} type="text" placeholder="Message ..." />
                    <button className="px-4 bg-purple-600 text-white" onClick={SendMassage}>send</button>
                </div>
            </div>
        </div>
    )
}