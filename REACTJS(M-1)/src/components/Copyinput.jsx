import React, { useState } from 'react'
import PopupContent from './PopupContent'

const Copyinput = () => {
    const [inputValue, setInputValue] = useState('')
    const [copied, setCopied] = useState(false)

    const handleCopy = () => {
        navigator.clipboard.writeText(inputValue).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        })
    }


    return (
        <div>

            <input type="text" value={inputValue}  onChange={e => setInputValue(e.target.value)} style={{ color: "black" }} />
            <button onClick={handleCopy} style={{ color: "black" }}>{copied ? 'Copied!' : 'Copy'}</button>   
            <PopupContent copied={copied}/>
        </div>
    )
}

export default Copyinput