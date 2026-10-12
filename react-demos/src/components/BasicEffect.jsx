import React, { useEffect } from 'react'
// Check the console to see the message 
const BasicEffect = () => {
    useEffect(() => {
        console.log("Effect has benn called !")
    },[])
  return (
    <div>
        <h1>
            Check the Console 
        </h1>
    </div>
  )
}

export default BasicEffect