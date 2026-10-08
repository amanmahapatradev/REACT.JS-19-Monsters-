// challenge - 6 *************************************

import React from 'react'

const Productinfo = () => {
    const product = {
        name: 'Laptop',
        price: 3000,
        availiability: "In Stock",
    }
  return <div>
    <h1>Name: {product.name}</h1>
    <h1>Price: ${product.price}</h1>
    <h1>Availability: {product.availiability}</h1>
  </div>
}

export default Productinfo

