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
// import React from 'react'

// const App = () => {
//   return (
    
//     <User 
//     img= "/GhostComando.jpeg"
//     name="Ghost comando " 
//     age={18} 
//     isMarried={false} 
//     hobbies={['Coding', 'Reading', 'hacking']} 
//     />

//   )}

// const User = (props) =>{
//   return <section>

//     <img src={props.img} alt={props.name} width={200} />
//     <h1>Name: {props.name}</h1>
//     <h2>Age: {props.age}</h2>
//     <h3>Married: {props.isMarried}</h3>
//     <h3>Hobbies: {props.hobbies}</h3>

//   </section>
// }

// export default App

// chutcut for props or Prop destructuring $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$ 

// import React from 'react'

// const App = () => {
//   return (
    
//     <User 
//     img= "/GhostComando.jpeg"
//     name="Ghost comando " 
//     age={18} 
//     isMarried={false} 
//     hobbies={['Coding', 'Reading', 'hacking']} 
//     />

//   )}

// const User = ({img, name, age, isMarried, hobbies}) =>{
//   return <section>

//     <img src={img} alt={name} width={200} />
//     <h1>Name: {name}</h1>
//     <h2>Age: {age}</h2>
//     <h3>Married: {isMarried}</h3>
//     <h3>Hobbies: {hobbies}</h3>

//   </section>
// }

// export default App

// Props & Product using in React components #######################################

// import React from 'react'
// import Person from './components/Person'
// import Product from './components/Product'

// const App = () => {
//   return (

//     <div>

//       <Person name='Aman' age={21} />
//       <Product name='iPhone' price={3000} />

//     </div>
//   )
// }

// export default App

//  Cards #########################################
// import React from 'react'
// import Card from "./components/Card";

// const App = () => {
//   return (
//     <div>
//         <Card>
//             <h1>My Card</h1>
//             <h1> This is some content for card 1</h1>
//         </Card>
//         <Card>
//             <h1>My Card</h1>
//             <h1> This is some content for card 2</h1>
//         </Card>
//         <Card>
//             <h1>My Card</h1>
//             <h1> This is some content for card 3</h1>
//         </Card>
//     </div>
//   )
// }

// export default App

// valid and inValid passwards (1) ##################################

// import React from 'react'

// const ValidPassword = () => <h1>Valid Password</h1>
// const InvalidPassword = () => <h1>Invalid Password</h1>

// const Password = ({isValid}) =>{
//   // if (isValid){
//   //   return <ValidPassword />
//   // }
//   // return <InvalidPassword />

//   return isValid ? <ValidPassword /> : <InvalidPassword />;

// }

// const App = () => {
//   return (
//     <section>
//       <Password isValid={false} />
//     </section>
//   )
// }

// export default App

// valid and inValid passwards (2) ##################################

// import React from 'react'

// const Cart = () => {
//   const items = ["Wireless Earbuds","Power Bank","New SSD","Hoddie"]

//   return (
//     <div>
//       <h1>Cart 🛒</h1>
//       {items.length > 0 && <h2>You have {items.length} items in the Cart </h2>} 

//       <ul>
//         <h4>Poducts</h4>

//         {items.map((item)=>(
//           <li key={Math.random()}>{item}</li>
//         ))}
//       </ul>

//     </div>
//   )
// }

// const App = () => {
//   return (
//     <Cart />
//   )
// }

// export default App

//  Weather Forcast & UserStatus & Greeting ##############################

// import React from 'react'
// import Weather from './components/Weather'
// import UserStatus from './components/UserStatus'
// import Greeting from './components/Greeting'

// const App = () => {
//   return (
//     <div>
//       <Weather />
//       <UserStatus loggedIn={true} isAdmin={false} />
//       <Greeting timeofDay = "morning" />
//     </div>
//   )
// }

// export default App

// Styling by using CSS #########################################
// (For icons)--> React Icons 

// import React from 'react'
// import { FaOpencart } from "react-icons/fa";
// import "./index.css"

// const App = () => {
//   return(
//     <section>
//       <FaOpencart />
//     </section>
//   )
// }

// export default App

// challenge - 7 (Styling)************************************************


