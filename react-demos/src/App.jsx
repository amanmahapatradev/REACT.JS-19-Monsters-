// const App = () =>{
//   return <section>hello</section>
// };

// export default App;

// challenge - 1 *******************************************

// import Greet from "./components/Greet";  
// import Add from "./components/Add";

// const App = () => {
//   return (
//   <Greet />,
//   <Add />
//   )
// };
// export default App;

// Challenge -2 *******************************************

// import Header from "./components/Header";
// import Main from "./components/Main";
// import Footer from "./components/Footer"

// const App = () => {
//   return (
//     <div>
//       <Header />
//       <Main />
//       <Footer />
//     </div>
//     );
// };

// export default App;

// jsx -> javascript + xml (html) 

// import React from 'react'

// const App = () => {
//   return <section id="section">
//     <h1> My Website </h1>
//     <article>
//       <h2>Welcome to react</h2>
//       <p className="text">Paragraph Content</p>
//     </article>
//   </section>
// }

// export default App

// challenge - 3 *******************************************

// import React from 'react'
// import WelcomeMessage from './components/WelcomeMessage'

// const App = () => {
//   return (
//     <section id="section">
//       <form htmlFor="name">Name:</form>
//       <input type="text" placeholder="Enter your name" />
//     </section>
//   )
// }

// export default App

// challenge - 4 *************************************************

// import React from 'react'
// import JSXRules from './components/JSXRules'

// const App = () => {
//   return <div>
//     <JSXRules />
//   </div>
// }

// export default App

// challenge - 5 **************************************************** 

// import React from 'react'

// const App = () => {
//   const myName = "19 Monsters";
//   const multiply = (a , b) => a*b;
//   const className = 'simple-class'
//   return (
//     <section>
//       <p> 2 + 2 = {2+2}</p>
//       <h1>{myName}</h1>
//       <p>My Friends List : {[' Alex',' John',' Jeson']}</p>
//       <p>54 * 99 = { multiply(54,99)}</p>
//       <p className={className}>This is special class</p>
//     </section>
//   )
// }

// export default App

// challenge - 6 ***********************************

// import React from 'react'
// import Greet from './components/Greet'
// import Productinfo from './components/Productinfo'

// const App = () => {
//   return (
//     <div>

//       <Greet />
//       <Productinfo />
      
//     </div>
//   )
// }

// export default App

// List-1 ##############################################

// import React from 'react'

// const App = () => {
//   const numbers = [1,2,3,4,5]
//   return <main>
//     {numbers.map(number => (
//       <ul key={number}>
//         <li>{number}</li>
//       </ul>
//     ))}
//   </main>
// }
// export default App

// List - 2 ###########################################

// import React from 'react'

// const App = () => {
//   const usersInfo =[
//     {
//       username: "Alex",
//       email: "alex145@gmail.com",
//       location: "USA",
//     },
//     {
//       username: "John",
//       email: "john124@gmail.com",
//       location: "UK",
//     },
//     {
//       username: "Jeson",
//       email: "json125687@gmal.com",
//       location: "CA",
//     },
//   ];
//   return (

//     <main>
//       {usersInfo.map(({ username, email, location}) => (
//         <ul key={Math.random()}>

//           <li>{username}</li>
//           <li>{email}</li>
//           <li>{location}</li>

//         </ul>
//       ))}
//     </main>
//   )
// }

// export default App

// List - 3 (UserList & ProductList) ####################################################### 

// import React from 'react'
// import UserList from './components/UserList'
// import ProductList from './components/ProductList'

// const App = () => {
//   return <div>
//     <UserList />
//     <ProductList /> 
//   </div>
// }

// export default App

// props ####################################################
import React from 'react'

const App = () => {
  return (
    
    <User 
    img= "react-demos/src/components/img"
    name="Ghost comando " 
    age={18} 
    isMarried={false} 
    hobbies={['Coding', 'Reading', 'hacking']} 
    />

  )}

const User = (props) =>{
  return <section>
    <img src={props.img} alt={props.name} width={200} />
    <h1>Name: {props.name}</h1>
    <h2>Age: {props.age}</h2>
    <h3>Married: {props.isMarried}</h3>
    <h3>Hobbies: {props.hobbies}</h3>

  </section>
}

export default App
