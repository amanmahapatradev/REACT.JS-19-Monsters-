// Challenge - 1 ****************************************
// const Greet = () => {
//   return <h1>Hello, Aman </h1>; 
// };

// export default Greet; 

// challenge - 6 *********************************  

import React from 'react'

const Greet = () => {
  const greet = "Hello";
  const date = new Date();
  return (
    <div>
      <h1> {greet}</h1>
      <p>Date: {date.getDate()}</p>
    </div>
  )
}

export default Greet