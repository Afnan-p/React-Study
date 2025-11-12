import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Test from './Test'

function App() {
  const [count, setCount] = useState(0)

function COUNT(params) {
        if(count<10){
        setCount(count+1)
        }
    }
    

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
     <button onClick={COUNT}>

        {/* <button onClick={() => setCount((count) => count + 1)}> */}
          count is {count}
        </button>
       
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
     <Test count={count}  setCount={setCount} /> 
      {/* props value */}
    </>
    
  )
}

export default App
