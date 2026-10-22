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

// challenge - 7 (Style Cards)************************************************

// import React from 'react'
// import StyleCard from './components/StyleCard'
// import ProfileCard from './components/ProfileCard'
// import IconComponents from './components/IconComponents' 

// const App = () => {
//   return (
//     <div>
//       <StyleCard />
//       <ProfileCard />
//       <IconComponents />
//     </div>
//   )
// }

// export default App

// Button #############################################

// import React from 'react'
// const Button = () =>{
//     const handleClick = () =>console.log(Math.random(Math.random()*10))
//     return <button onClick={handleClick}>
//         Click
//     </button>
// }

// const Copy = () => {
//     const copyHandler = () => {
//         console.log("Stop stearling my content")
//     }
//     return (
//         <p onCopy={copyHandler}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem est quaerat facilis, repellendus tenetur voluptatibus atque id aliquam. Repellendus perspiciatis nisi quo repudiandae a ea quidem distinctio ipsa ex deleniti.</p>
//     )
// }

// const Move = () => {
//     function moveHendler(){
//         alert('Mouse move event fired')
//         console.log('Mouse move event fired')
//     }
//     return (
//         <p onMouseMove={moveHendler}>
//             Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae quo fugiat, quas eos mollitia eligendi iste soluta voluptatibus officia ullam, odio nisi molestiae! Atque, eligendi ut ex pariatur explicabo cupiditate.
//         </p>
//     )
// }

// const App = () => {
//   return (
//     <section>
//         {/* <Button /> */}
//         {/* <Copy /> */}
//         <Move />
//     </section>
//   )
// }

// export default App

// useState ######################################

// import React from 'react'
// import { useState } from 'react'

// const App = () => {
//     const counter = useState("Aman webdev");
//     console.log(counter)
//   return (
//     <section>

//     </section>
//   )
// }

// export default App

// destructuring of useState ##################################### 

// import React, { useTransition } from 'react'
// import { useState } from 'react'

// const App = () => {
//     const [count, setCount] = useState(0); 
//     const increment = () => setCount(count + 1)
//     const decrement = () => setCount(count - 1)

//     const [friends, setFriends] =useState(['Alex','Jhon']);
//     const addOneFriend = () => setFriends([...friends, " Ayush "])
//     const removeFriend = () => setFriends(friends.filter((f) => f === 'Alex'))

//     const updateOneFriend = () => {
//         setFriends(friends.map((f) => (f === 'Alex' ? 'Alex Switch' : f)))
//     }

//     const [movie, setMovie]= useState({
//       title: "TheExpendable 3",
//       rating: 7,
//     });

//     const handleClick = () => {setMovie({...movie, rating: 9})}

//     // const handleClick = () => {
//     //   const copyMovie = {
//     //     ...movie,
//     //     rating: 9 
//     //   } 
//     //   setMovie(copyMovie)
//     // }

//   return (
//     <section>
//         <h1>{count}</h1>
//         <button onClick={increment}>+</button>
//         <button onClick={decrement}>-</button>

//         {friends.map((f) => (
//         <li key={Math.random()} >{f}</li>
//         ))}

//         <button onClick= {addOneFriend}>Add new Friend</button>
//         <button onClick= {removeFriend}>Remove one Friend</button>
//         <button onClick= {updateOneFriend}>Update one friends</button>

//         <h1>Title: {movie.title}</h1>
//         <p>Rating: {movie.rating}</p>
//         <button onClick={handleClick}>Change Rating</button>
//     </section>
//   )
// }

// export default App

// List of Arry in the case of Object for useSate ############################

// import React, { useState } from 'react'

// const App = () => {
//   const [movies, setmovies] = useState([
//     { id: 1, title: "The Lion King", rating: 8.6 },
//     { id: 2, title: "The Expendables 3", rating: 7 },
//     { id: 3, title: "The Dark Knight", rating: 9.0 },
//     { id: 4, title: "The Avengers", rating: 9.2 }
//   ]);

//   const handleClick = () => {
//     setmovies(movies.map((m) => (m.id === 1 ? {...m, title: "Lion King: Reimagined" } : m)))
//   }

//   return (
//     <div>
//       {movies.map(m => (
//         <li key={Math.random()}>{m.title}</li>
//       ))}

//       <button onClick={handleClick}>Change Name</button>
//     </div>
//   )
// }

// export default App

// count and counter for ComponentOne.jsx & ComponentTwo.jsx (useState)##########################

// import React from 'react'
// import {useState} from "react"
// import ComponentOne from './components/Componentone';
// import ComponentTwo from './components/ComponentTwo';

// const App = () => {
//   const [count , setCount] = useState(0);

//   return (
//     <section>
//       <ComponentOne count={count} onClickHandler={() => setCount(count + 1)} />
//       <ComponentTwo count={count} onClickHandler={() => setCount(count + 1)}  />
//     </section>
//   )
// }

// export default App

//  for ExampleOne (useState) ################################

// import React from 'react'
// import ExampleOne from './components/ExampleOne'
// import ExampleTwo from './components/ExampleTwo'
// import ExampleThree from './components/ExampleThree'

// const App = () => {
//   return (
//     <div>
//       <ExampleOne />
//       <ExampleTwo />
//       <ExampleThree />
//     </div>
//   )
// }

// export default App

// challenge - 8 (useState)************************************************

// import React from 'react'
// import Counter from './components/Counter(8)'
// import TodoList from './components/TodoList(8)'
// import Profile from './components/Profile(8)'
// import ShoppingList from './components/ShoppingList(8)'

// const App = () => {
//   return (
//     <div>
//       <Counter />
//       <TodoList />
//       <Profile />
//       <ShoppingList />
//     </div>
//   )
// }

// export default App

// For Copyinput & Popup Content (useState) ########################################

// import React from 'react'
// import Copyinput from './components/Copyinput'

// const App = () => {
//   return (
//     <div>
//       <Copyinput /> 
//     </div>
//   )
// }

// export default App

//  For Switcher (useState) ########################################

// import React from 'react'
// import Switcher from './components/Switcher'

// const App = () => {
//   return (
//     <div>
//       <Switcher />
//     </div>
//   )
// }

// export default App

// We setup useEffect hook to run some code WHEN
// 👉 Component renders for the (First Time)
// 👉 & WHETHER it re-renders
// 👉 & some data in our component changed.

// import React, { useState , useEffect } from 'react'

// const App = () => {
//   const [value , setValue] = useState(0)
//   const [something , setSomething] = useState(0)

//   if (value > 0){
//     useEffect(() => {
//       console.log('call useEffect')
//       document.title = `Increment ${value}`
//     }, [value])
//   }


//   return (
//     <div>
//       <h2>{value}</h2>
//       <button onClick={() => setValue(value + 1)} style={{color:"black"}}>Click Me</button>
//       <button onClick={() => setSomething(value + 1)} style={{color:"black"}} >Increment by something</button>
//     </div> 
//   )
// }

// export default App

// Fetching datta using useEffect *************************************************** 

// import React, { useState, useEffect } from 'react'

// const App = () => {
//   const [data1, setData1] = useState([])
//   const [data2, setData2] = useState([])

//   useEffect(() => {
//     async function getData(){
//       const response1 = await fetch('https://jsonplaceholder.typicode.com/posts')
//       const posts = await response1.json()
//       const response2 = await fetch('https://jsonplaceholder.typicode.com/todos')
//       const todos = await response2.json()

//       if (posts && posts.length) setData1(posts);
//       if (todos && todos.length) setData2(todos);
//     }
//     getData();
    
//   }, [])

//   return (
//     <div style={{ maxHeight: "80vh", overflowY: "auto", padding: "1rem" }}>
//       <ul>
//         {data1.map((post) => (
//           <section>
//             <li>{post.title}</li>
//             <li>{post.body}</li>
//           </section>
//         ))}
//       </ul>
//       <ul>
//         {data2.map((todo) => (
//           <section key={todo.id}>
//             <li>{todo.title}</li>
//             <li>{todo.body}</li> 
//           </section>
//         ))}
//       </ul>
//       {/* <h2>Posts</h2>
//       <ul>
//         {data1.map((item) => (
//           <li key={item.id}>{item.title}</li>
//         ))}
//       </ul>

//       <h2>Todos</h2>
//       <ul>
//         {data2.map((item) => (
//           <li key={item.id}>{item.title}</li>
//         ))}
//       </ul> */}
//     </div>
//   )
// }

// export default App

//  Basic use of useState (BasicEffecct,CounterEffect,FetchDataEffect) ******************************************************************** 

// import React from 'react'
// import BasicEffect from './components/BasicEffect'
// import CounterEffect from './components/CounterEffect'
// import FetchDataEffect from './components/FetchDataEffect'

// const App = () => {
//   return (
//     <div>
//       <BasicEffect />
//       <CounterEffect />
//       <FetchDataEffect />
//     </div>
//   )
// }

// export default App

// Use of CreateContext by Context API (ComponentA,B & C)*******************************  

// import React,{ createContext } from 'react'
// import ComponentA from './components/ComponentA'

// export const Data = createContext()
// export const Data1 = createContext()

// const App = () => {
//   const name = "Aman"
//   const age = 18
//   return (
//     <div>
//       <Data.Provider value={name}>
//         <Data1.Provider value={age}>
//           <ComponentA />
//         </Data1.Provider>
//       </Data.Provider>
//     </div>
//   )
// }

// export default App

//  Challenge - 9 (useContext) ****************************************************************** 

// import React from 'react'
// import { UserProvider } from './components/UserContext(9)'
// import UserProfile from './components/UserProfile(9)'
// import UpdateUser from './components/UpdateUser(9)'

// const App = () => {
//   return (
//     <UserProvider>
//       <UserProfile /> 
//       <UpdateUser />
//     </UserProvider>
//   )
// }

// export default App

// UseReducer Hook  #######################################################

// import React,{useReducer} from 'react'

// const initialState = { count: 0 }
// const reducer = (state, action) => {
//   switch(action.type){

//     case "increment":
//       return {...state, count: state.count + 1}
//       break;

//     case "decrement":
//       return {...state, count: state.count - 1}
//       break;
    
//     case "reset":
//       return {...state, count: 0}
//       break;

//     default:
//       return state
//   }
// }

// const App = () => {
//   const [state, dispatch] = useReducer(reducer, initialState)
//   return (
//     <div>
//       <button onClick={() => dispatch({type: "increment"})} style={{color:"black"}}>+</button>
//       <button onClick={() => dispatch({type: "decrement"})} style={{color:"black"}}>-</button>
//       <button onClick={() => dispatch({type: "reset"})} style={{color:"black"}}>Reset</button>
//       <h2 style={{color:"black"}}>Count: {state.count}</h2>

//     </div>
//   )
// }

// export default App

// CounterReducer.js and Counter.jsx useReducer (increment By amount) ************************************************************ 

// import React from 'react'
// import Counter from './components/Counter'

// const App = () => {
//   return (
//     <div>
//       <Counter />
//     </div>
//   )
// }

// export default App

// useRef() **************************************************** 

// import React,{ useRef } from 'react'

// const App = () => {
//   const inputElement = useRef(null)

//   const focusInput = () => {
//     inputElement.current.focus()
//     inputElement.current.value = "Aman"
//     inputElement.current.style.color = "red"
//   }

//   return (
//     <div>
//       <input type="text" ref={inputElement} />
//       <button onClick={() => focusInput()} style={{color: "black"}}>Focus and Write Aman</button>
//     </div>
//   )
// }

// export default App

// challenge-10 (useRef) , Timer.jsx & FocusInput.jsx ######################################################

// import React from 'react'
// import FocusInput from './components/FocusInput'
// import Timer from "./components/Timer"

// const App = () => {
//   return (
//     <div>
//       <FocusInput />
//       <Timer />
//     </div>
//   )
// }

// export default App

// Custom Hooks (useFetch.jsx)##########################################################################

// import React, { useEffect,useState } from 'react'
// import useFetch from './components/useFetch'

// const App = () => {
//   const [data] = useFetch("https://jsonplaceholder.typicode.com/todos")
//   // const [data, setData] = useState(null)

//   // useEffect(() => {
//   //   fetch('https://jsonplaceholder.typicode.com/todos')
//   //   .then((res) => res.json())
//   //   .then((data) => setData(data))
//   //   .catch((err) => console.log(err))
//   // },[])

//   return (
//     <div>
//       {data && data.map((item) => {
//         return <p key={item.id} style={{color:"black"}}>{item.title}</p>
//       })}
//     </div>
//   )
// }

// export default App

// useId() (UniqueId.jsx) ########################################################################################## 

// import React from 'react'
// import UniqueId from './components/UniqueId'

// const App = () => {
//   return (
//     <div>
//       <UniqueId />
//       <p>
//         Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae sint, cupiditate labore earum molestias quidem asperiores explicabo perspiciatis rem hic, nulla aspernatur quaerat consequatur culpa doloribus cumque reiciendis illum omnis?
//       </p>
//     </div>
//   )
// }

// export default App

// PROJECT-1 %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%

import React from 'react'
// import Counter from './components/PROJECT/Counter'
// import Todo from './components/PROJECT/Todo'
// import Meals from './components/PROJECT/Meals'
// import Calculator from './components/PROJECT/Calculator'
// import ToggleBackgroundColor from './components/PROJECT/ToggleBackgroundColor'
// import HiddenSearchBar from './components/PROJECT/HiddenSearchBar'
// import Testimonials from './components/PROJECT/Testimonials'
// import {accordianData} from './utils/content'
// import Accordion from './components/PROJECT/Accordion'
import Form from './components/PROJECT/Form'
import ProjectApp from './components/PROJECT-1/App'

const App = () => {
  return (
    <div>
      {/* <Counter /> */}
      {/* <Todo /> */}
      {/* <Meals /> */}
      {/* <Calculator /> */}
      {/* <ToggleBackgroundColor /> */}
      {/* <HiddenSearchBar /> */}
      {/* <Testimonials /> */}
      {/* <div className='accordian'>
        {accordianData.map(({title, content}) => (
          <Accordion title={title} content={content} />
        ))}
      </div> */}
      {/* <Form /> */}
      <ProjectApp />
    </div>
  )
}

export default App
