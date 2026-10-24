import React from 'react'

const EventHandling = () => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        console.log("Buttonclicked", e.currentTarget)
    }

    const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
        console.log("Mouse entered!", e.currentTarget)
    }

  return (
      <div onMouseEnter={handleMouseEnter} >
          <h2>EventHandling</h2>
          <button style={{ color: "black" }} onClick={handleClick}>Click here</button>
      </div>
  )
}

export default EventHandling