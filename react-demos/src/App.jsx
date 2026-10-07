// const App = () =>{
//   return <section>hello</section>
// };

// export default App;

// challenge - 1 *******************************************

// import Greet from "./components/Greet";  
// import Add from "./components/Add";

// const App = () => {
//   // return <Greet />
//   return <Add />;
// };
// export default App;

// Challenge -2 *******************************************

import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer"

const App = () => {
  return (
    <div>
      <Header />
      <Main />
      <Footer />
    </div>
    );
};

export default App;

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