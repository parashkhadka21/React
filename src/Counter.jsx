// import React from 'react'
import {useState} from "react";
function Counter() {
    //hooks-function inbuilt
    //useName
    let [val,setVal]=useState(1);
    // let increment=()=>{
    //     setVal()
    // }
  
  return (
    <div>
      <h1>This is counter-{val}</h1>
      <button onClick={()=>{
        if(val<10){
        setVal(val+1)
        }
      }}>
    Increment
    </button> 
    <h1>This is decrement counter-{val}</h1>
       <button onClick={()=>{
        // increment();
        if(val>1)
        setVal(val-1)
      }}>Decrement
      </button>
      <h1>This is reset counter-{val}</h1>
      <button onClick={()=>{
      setVal(1)}}>
        Reset
      </button>
      <br />
{/* 
      <input onChange ={(e)=>{
        //console.log(e.target.value)
        setName(e.target.value)
      }} type="text" placeholder="Enter value" />

      <button onClick={()=>{
        getData();
        setVal(val+getData)
      }}
      >click</button> */}
      
   </div>
  )
}

export default Counter;
//real dom-ui/browser  
// state change -rerender
//virtual dom-in memory copy of real dom
