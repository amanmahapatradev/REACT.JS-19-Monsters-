import React, { useReducer } from 'react'
import Count from '../Count'

type State = { count: number }
type Action = {type: "INCREMENT"} | {type: "DECREMENT"}

const reducer = (state:State , action : Action): State => {
    switch (action.type) {
        case "INCREMENT":
            return { count: state.count + 1 }
        case "DECREMENT":
            return { count: state.count - 1 }
        default:
            return state
    }
}

const Counter2 = () => {
    const [state , dispatch] = useReducer(reducer, {count: 0})
  return (
      <div>
          <p>Counter: {state.count}</p>
          <button style={{color: "black"}} onClick={() => dispatch({type: "INCREMENT"})}>Increment</button>
          <button style={{color: "black"}} onClick={() => dispatch({type: "DECREMENT"})}>Decrement</button>
    </div>
  )
}

export default Counter2