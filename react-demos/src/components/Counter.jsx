import React,{ useReducer, useState } from 'react'
import { CountReducer , initialState } from '../CounterReducer'

const Counter = () => {
    const [state, dispatch] = useReducer(CountReducer, initialState)
    const [inputValue, setInputValue] = useState(0)

    const handleIncrement = () => { dispatch({ type: "increment"})}
    const handleDecrement = () => { dispatch({ type: "decrement"})}

    const handleIncrementAmount = () => {dispatch({type: 'incrementByAmount', payload: +inputValue}) 
    setInputValue(0)}

    const handleDecrementAmount = () => {dispatch({type: 'decrementByAmount', payload: -inputValue})
    setInputValue(0)}

  return (
    <div>
        <h2>Count: {state.count} </h2>
        <button onClick={handleIncrement} style={{color: "black"}}>increment</button>
        <button onClick={handleDecrement} style={{color: "black"}}>decrement</button> 

        <div>
            <input type="number" value={inputValue} style={{color: "black"}} onChange={e => setInputValue(e.target.value)}  />
            <button onClick={handleIncrementAmount} style={{color: "black"}}>+</button>
            <button onClick={handleDecrementAmount} style={{color: "black"}}>-</button>
        </div>
    </div>
  )
}

export default Counter