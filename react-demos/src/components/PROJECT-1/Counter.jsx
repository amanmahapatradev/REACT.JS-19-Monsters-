import React,{useState} from 'react'
import './style.css'

const Counter = () => {
    const [count, setCount] = useState(0);
    
    const increment = () => setCount(count + 1)
    const decrement = () => setCount(count - 1)
    const reset = () => setCount(0)


  return (
    <div className='container'>
        <div>
            <h1 className='number'>{count}</h1>
        </div>
        <div className='btns-container'>
            <button className="increment" onClick={increment} style={{color: "black"}}>+</button>
            <button className="decrement" onClick={decrement} style={{color: "black"}}>-</button>
            <button className="reset" onClick={reset} style={{color: "black"}}>Reset</button>

        </div>
    </div>
  )
}

export default Counter