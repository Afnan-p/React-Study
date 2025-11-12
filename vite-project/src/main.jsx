import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Test from './Test.jsx'
import { MapData } from './MapData.jsx'
import { ShowTitle } from './ShowTitle.jsx'
import Data from './Data.jsx'
import { CountProvider } from './context/Countcontext.jsx'
import { Count } from './context/useReducer.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Test/> */}
     {/* <MapData/> */}
<CountProvider>
     {/* <ShowTitle/>
   <Data/> */}
   {/* </useRe */}
   <Count/>
   </CountProvider>
  </StrictMode>,
 
  
)
