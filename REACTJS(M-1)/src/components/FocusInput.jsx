import React,{ useRef } from 'react'

const FocusInput = () => {
    const inputRef = useRef(null)
    const focusInput = () => {
        if (inputRef.current){
            inputRef.current.focus();
        }
    }

  return (
    <div>

        <input type="text" ref={inputRef} placeholder="Click the button" style={{color: "black"}} />
        <button onClick={focusInput} style={{color: "black"}} >Focus input</button>

    </div>
  )
}

export default FocusInput