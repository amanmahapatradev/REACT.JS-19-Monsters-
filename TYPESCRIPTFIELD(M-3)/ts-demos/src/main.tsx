import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import App from './App.tsx'
// import App1 from './App1.tsx'
// import App3 from './App3.tsx'
import INFO1 from './INFO1.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <App /> */}
    {/* <App1 /> */}
    {/* <App3 /> */}
    <INFO1 />
  </StrictMode>,
)
