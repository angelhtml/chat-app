import axios from "axios"
import { useEffect, useState } from "react"
import { redirect, useLocation, useNavigate } from "react-router-dom"

export default function Home({UsersList}){
    const [users, setUsers] = useState()
    let navigate = useNavigate()
    /*
    useEffect(() => {
        axios({
            method:"GET",
            url:"http://localhost:3001/getusers"
        })
        .then(function (res){
            setUsers(res.data)
            UsersList(res.data)
        })
        .catch(function (err){
            console.log(err)
        })
    },[])*/

    // add contarct request
    const AddContarct = (friend) => {
        if(localStorage.getItem("user_id")){
            axios({
            method:"POST",
            url:"http://localhost:3001/createcontact",
            data: {
                creator: localStorage.getItem("user_id"),
                friend: friend
            }
        })
        .then(function (res){
            console.log(res.data)
            if(res.data.msg == "success"){
                navigate(`/chat/${res.data.data[0].room}/${friend}`)
            }
            if(res.data.msg == "contact is already exist"){
                navigate(`/chat/${res.data.data[0].room}/${friend}`)
            
            }
            else{
                alert(res.data.msg)
            }
        })
        .catch(function (err){
            console.log(err)
        })
        }
        
    }
    return(
        <div className="pt-8">
            <h1>Home Screen</h1>
            <h2>peoples</h2><hr />
            <div className="flex flex-col">
                {UsersList && UsersList.map(i => 
                    i.user_id == localStorage.getItem("user_id") ? <div key={i._id}></div> :
                    <button onClick={() => AddContarct(i.user_id)} key={i._id}>{i.name}</button>
                )}
            </div>
            
        </div>
    )
}