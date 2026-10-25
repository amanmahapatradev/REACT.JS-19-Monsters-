import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import MyProvider,{ Mycontext } from './components/Mycontext'
// import App from './App.tsx'
// import App1 from './App1.tsx'
// import App3 from './App3.tsx'
// import INFO1 from './INFO1.tsx'
// import Count from './Count.tsx'
// import CounterEg from './CounterEg'
// import TODO from './TODO'
// import FORM from './FORM'
// import Context from './Context'
import CounterComp from './CounterComp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MyProvider>
    {/* <App /> */}
    {/* <App1 /> */}
    {/* <App3 /> */}
    {/* <INFO1 /> */}
    {/* <Count /> */}
    {/* <CounterEg /> */}
    {/* <TODO /> */}
    {/* <FORM /> */}
    {/* <Context /> */}
    <CounterComp />
    </MyProvider>
  </StrictMode>,
)
