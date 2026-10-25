import React, { type FC, useContext } from 'react'
import { Mycontext } from './Mycontext'


const Counter1: FC = () => {
  const { count, increment, decrement } = useContext(Mycontext) 

  return (
    <div>
      <p>Count : {count}</p>
      <button style={{color:"black"}} onClick={increment}>Increment</button>
      <button style={{color:"black"}} onClick={decrement}>Decrement</button>
    </div>
  )
}

export default Counter1