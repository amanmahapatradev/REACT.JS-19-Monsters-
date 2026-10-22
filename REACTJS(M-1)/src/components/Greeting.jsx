// import React from 'react'

// const Greeting = (props) => {
//     return props.timeofDay === 'morning' ? (<h1>Good Morning</h1>) : (<h1>Good Afternoon</h1>)
// }

// export default Greeting

// destructuring of props $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$

import React from 'react'

const Greeting = ({timeofDay}) => {
    return timeofDay === 'morning' ? (<h1>Good Morning</h1>) : (<h1>Good Afternoon</h1>)
}

export default Greeting