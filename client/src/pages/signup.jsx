import axios from "axios"
import { useState } from "react"

export default function Signup(){
    const [username, setUsername] = useState()
    const [password, setPassword] = useState()
    const [email, setEmail] = useState()

    const Submit = () => {
        axios({
            method:"POST",
            url: "http://localhost:3001/signup",
            data: {
                name : username,
                password: password,
                email: email
            }
        })
        .then( function (res) {
            console.log(res.data)
            if(res.data.success){
                localStorage.setItem("user_id", res.headers["user_id"])
                window.location.assign("/")
            }
            alert(res.data.msg)
        })
        .catch( function (err){
            console.log(err)
        })
    }
    return(
        <div>
            <input onChange={(e) => setUsername(e.target.value)} type="text" placeholder="username"/>
            <input onChange={(e) => setPassword(e.target.value)} type="password" placeholder="password"/>
            <input onChange={(e) => setEmail(e.target.value)} type="email" placeholder="email"/>
            <input onClick={Submit} type="submit" />
        </div>
    )
}