// Use state
import React from 'react'

const Componentone = ({count, onClickHandler}) => {
    const handleClick = () => onClickHandler();

  return (
    <div>
        <p>{count}</p>
        <button onClick={handleClick}>Increment</button>
    </div>
  )
}

export default Componentone