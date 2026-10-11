import React, { useState } from 'react'

const Switcher = () => {
    const [sw , setSw] = useState(false);
  return (
    <div>{sw ? <span>Dark</span> : <span>Light</span>} 
    <br /> 
    <input type="text" key={sw ? "dark":"white" }  style={{ color: "black" , fontSize: "20px" }} /> 
    <button onClick={() => setSw((s) => !s)}>Switch</button>
    </div>
  )
}

export default Switcher