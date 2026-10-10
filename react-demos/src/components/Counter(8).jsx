import React,{useState} from 'react'

const Counter = () => {
    const [count, setCount] = useState(0)
  return (
    <div>
        <p>You clicked {count} times </p>
        <button onClick={() => setCount(count + 1)} style={{color:"black"}}>Increment</button>
        <button onClick={() => setCount(count - 1)} style={{color:"black"}}>Decrement</button>
    </div>
  )
}

export default Counter