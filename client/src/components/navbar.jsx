import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Navbar({Information}){
    const [verified, setVerified] = useState(false)
    const [info, setInfo] = useState()

    useEffect(() => {
        if(localStorage.getItem("user_id")){
            axios({
                method:"GET",
                url: "http://localhost:3001/checkuser",
                headers: {
                    user_id: localStorage.getItem("user_id")
                }
            })
            .then( function (res){
                if(res.data.success){
                    setVerified(true)
                    setInfo(res.data)
                    Information(res.data)
                }
                if(!res.data.success){
                    setVerified(false)
                    if(window.location.pathname !== "/signup"){
                        window.location.assign("/signup")
                    }
                }
            })
            .catch( function (err){
                console.log(err)
            })
        }
    },[])

    return(
        <div className="fixed w-full">
        <div className=" flex items-center w-full h-9 bg-purple-500 gap-6 text-white">
            <Link to="/" >Home</Link>
            {verified ?
            <>
                <button>{info.username}</button>
                <button onClick={()=> {localStorage.removeItem("user_id"); window.location.reload()}} className="">LogOut</button>
            </>
            :
            <>
                <Link to="/signup">Sign up</Link>
            </>
            }
            
        </div>
        </div>
    )
}