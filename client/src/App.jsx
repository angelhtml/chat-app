import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import InfiniteScroll from 'react-infinite-scroll-component';
import axios from 'axios';
import {
  BrowserRouter as Router,
  Route, Routes
} from 'react-router-dom';
import Home from './pages/home';
import Chat from './pages/chat';
import Signup from './pages/signup';
import Navbar from './components/navbar';


const size = 5

function App() {
  /*
  const [newsText, setNewsText] = useState([]);
  const [page,setPage]= useState(1);
  const [more, setMore] = useState(true)
  const [loader, setLoader] = useState(true)

  const fetchMoreData =  ()=>{
    setPage(page+1);
    axios({
      method:"GET",
      url:`http://localhost:3001/api/?page=${page}&size=${size}`,
    })
    .then( function (res){
      if (res.status === 200) {
        // end of the data
        if(res.data[0] == undefined){
          setMore(false)
        }
        if(res.data){
          setNewsText(newsText.concat(res.data))
        }
      }
    })
    .catch( function (err){
      console.log(err)
      setLoader(false)
    })
  }
        
  useEffect(() => {
    fetchMoreData()
  },[])
  */

  const [userinfo, setuserInfo] = useState()
  const [userslist, setUsersList] = useState()

  useEffect(() => {
    axios({
        method:"GET",
        url:"http://localhost:3001/getusers"
    })
    .then(function (res){
      setUsersList(res.data)
    })
    .catch(function (err){
        console.log(err)
    })
},[])


  return (
    <div className='dark:bg-gound_dark dark:text-white'>
      <Navbar Information={(i) => setuserInfo(i)}/>
    <Routes>
        <Route path="/" element={ <Home UsersList={userslist}/> } />
        <Route path="/signup" element={ <Signup/> } />
        {<Route path="/chat/:room_id/:getter" element={ <Chat userinfo={userinfo} userslist={userslist}/> } />}
      </Routes>
    </div>
  )
}

export default App
