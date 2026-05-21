import React, { useEffect, useState } from 'react'
import {useNavigate,useParams} from 'react-router-dom'
function Verify() {
let [res,setres]=useState({})
let {token}=useParams();
let navigate=useNavigate()
 useEffect(()=>{
async function emailVerify()
 {
       try {
    let url=`http://localhost:7070/verify/${token}`
    let result=await fetch(url)
    let data=await result.json()
    if(data.statusCode==400)
    {
        navigate('/resend')
    }
    else if(data.statusCode==404)
    {
         navigate('/register')
    }
    else{
       navigate('/login')
    }
    } catch (error) {
      console.log(error.message)
    }
 }
 if(token)
 {
    emailVerify()
 }
 },[])
  return (
    <div>
       <h1>Email Verify...</h1>
    </div>
  )
}

export default Verify