import { useState } from 'react'
import UserProfile from './components/UserProfile'
import Counter1 from './components/Counter1'

const CounterEg = () => {
    const [count, setCount] = useState<number>(0)

    const increment = () => {
        setCount((prevCount) => prevCount + 1 )
    }

  return (
      <div>
          <h1>Counter: {count} </h1>
          <button onClick={increment} style={{ color: 'black' }}>Increment</button>
      <UserProfile />
      <Counter1 />
    </div>
  )
}

export default CounterEg