import React,{useEffect,useState}from 'react'
import axios from 'axios'

export default function Doctors() {
    useEffect(()=>{
        fetchDoctors()
    },[]) 
    const [doctors,setDoctors]=useState([])
    function fetchDoctors(){
        axios.get("https://doc-back1.onrender.com/Doctors")
            .then((res)=>{
                console.log(res.data)
                setDoctors(res.data)
                 let doc = res.data
                 doc.map((i)=>{
                    document.write(i.name+ "   " + i.salary + "<br>")
                         
                    })
            })
    }
  return (
    <div>
      
    </div>
  )
}
