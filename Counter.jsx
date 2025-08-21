import React, { useState } from 'react'
import './Counter.css'

const Counter = () => {
    const [c,setCount]= useState(0);    
  return (
    <div className='count-container'>
        <p id="para">You have clicked {c} times</p>
        <button id="btn" onClick={()=>{setCount(c+1)}}>Click me</button>
    </div>
  )
}

export default Counter
