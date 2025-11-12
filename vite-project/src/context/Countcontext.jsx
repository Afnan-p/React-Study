import React, { createContext, useState } from 'react'


 export const Countcontext=createContext()
export const CountProvider = ({children}) => {
    const [count,setCount]=useState(0);





  return <Countcontext.Provider value={{count}}>{children}</Countcontext.Provider>
  
  
}
