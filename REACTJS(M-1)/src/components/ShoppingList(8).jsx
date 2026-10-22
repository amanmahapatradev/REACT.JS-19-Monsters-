import React, { useState } from 'react'

const ShoppingList = () => {
    const [items , setItems] = useState([]);
    const [name , setName] = useState([]);
    const [quantity, setQuantity] = useState([])
    const [price, setprice] = useState([])

    const handleSubmit = e =>{
        e.preventDefault()

        if(!name || !quantity) return;

        const newItem ={
            name,
            quantity: parseInt(quantity),
        }

        setItems((prevItems) => [...prevItems, newItem])
        setName('')
        setQuantity('')
        setprice('')
    }

  return (
    <div>
        <h1>Shopping List</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="item Name" value={name} onChange={(e) => setName(e.target.value)} style={{color:"black"}} />
            <input type="number" placeholder='Quantity' value={quantity} onChange={(e) => setQuantity(e.target.value)} style={{color:"black"}} />
            <button type='submit' style={{color:"black"}}>Add Item</button>
        </form>
        <ul>
            {items.map((item, index) =>(
                <li key={index} style={{color:"black"}}>
                    {item.name} - Quantity: {item.quantity}
                </li>
            ))}
        </ul>
    </div>
  )
}

export default ShoppingList