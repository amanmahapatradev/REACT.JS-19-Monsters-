// List - 3 (ProductList) ####################################################### 
import React from 'react'

const ProductList = () => {
    const products = [
        { id: 1, name: "iphone", price: "$1000"},
        { id: 2, name: "Laptop", price: "$1200"},
        { id: 3, name: "HeadPhones", price: "$150"},
    ]
  return <div>
    { products.map(p => (
        <div key={p.id}>
            <h2>Name: {p.name}</h2>
            <h2>Price: {p.price}</h2>
        </div>
    ))}
  </div>
}

export default ProductList