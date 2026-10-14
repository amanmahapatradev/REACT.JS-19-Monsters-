import React,{useId} from 'react'

const UniqueId = () => {
    const id = useId()

  return (
    <div>
        <label htmlFor={`${id}-email`} style={{color: 'black'}}>Email</label>
        <input type="email" id={`${id}-email`} style={{color: 'black'}} />

        <br />

        <label htmlFor={`${id}-password`} style={{color: 'black'}}>Password</label>
        <input type="password" id={`${id}-password`} style={{color: 'black'}} />
    </div>
  )
}

export default UniqueId