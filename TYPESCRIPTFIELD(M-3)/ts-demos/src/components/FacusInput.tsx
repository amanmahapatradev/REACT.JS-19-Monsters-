import { useRef } from 'react'

const FacusInput = () => {

    const inputRef = useRef<HTMLInputElement>(null)

    const handleFocus = () => {
        inputRef.current?.focus()
    }
  return (
      <div>
          <input type="text" ref={inputRef} placeholder='Click the Button to focus me' />
          <button style={{ color: "black" }} onClick={handleFocus}>Focus Inoput</button>
    </div>
  )
}

export default FacusInput