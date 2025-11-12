import React, { useContext, useEffect, useState } from 'react'
import { Countcontext } from './context/Countcontext'

export default function Data() {

  let [Data, setData] = useState([])
 const {count}=useContext(Countcontext)
 console.log(count,"countttt");
 


  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(json => setData(json))
  }, [])
  console.log("===data", Data);


  function del(id) {
    let res = Data.filter((v) => v.id != id)
    setData(res)
  }
  return (
    <div>
      {Data?.map((val, i) => <p key={val.id}>{val.id}-{val.title}
        <button onClick={() => del(val.id)}>Delete</button></p>
      )}
    </div>
  )
}    
