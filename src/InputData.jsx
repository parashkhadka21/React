// import React from 'react'
import {useState} from "react"
function InputData() {
    const [name,setName]=useState("")
    const getData=()=>{
    console.log(name)}
  return (
    <div>
      <label htmlFor="">Name:</label>
      <br />
      <input onChange ={(e)=>{
        //console.log(e.target.value)
        setName(e.target.value)
      }} type="text" placeholder="Enter your name" />

      <button onClick={()=>{
        getData();
      }}
      >click</button>
    </div>
  )
};

export default InputData;
