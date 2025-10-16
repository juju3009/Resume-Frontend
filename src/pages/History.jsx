import React, { useEffect, useState } from 'react'
import { deleteHistoryAPI, getHistoryAPI } from '../services/allAPIs';
import { Paper } from '@mui/material';
import { MdAutoDelete } from "react-icons/md";

function History() {
  const [resume,setResume]=useState([])
  const getHistory=async()=>{

  
  try{
             const response =await getHistoryAPI()
             console.log(response);
             setResume(response.data)
}                   
catch(err){
  console.log(err);
  
}
  }
const deleteHistory=async(id)=>{
  const response = await deleteHistoryAPI(id)
  console.log(response);
  alert("Deleted")
  getHistory()
  
}
  useEffect(()=>{
    getHistory()
  },[])
  return (
    <div>
<h1>Download Resume Details</h1>
<div className='row d-flex justify-content-evenly'>

{
  resume.length>0?
  resume.map((item)=>(
    <div className="col" style={{width:'350px'}}>
      <stack direction={'row'} justifyContent={'space-between'} alignItems={"center"}>
        Review at : {item.formatDateTime}
        <button onClick={()=>deleteHistory(item.id)}><MdAutoDelete className='text-danger'/></button>
       
      </stack>
      <Paper>
        <img src={item.imgUrl} alt="" height={'400px'}/>
      </Paper>

    </div>
  ))
  :"history no availble"
}
</div>
    </div>

)}
export default History