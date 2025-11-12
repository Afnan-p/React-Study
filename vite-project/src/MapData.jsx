import React, { useState } from 'react'

// export const MapData = () => {
//  const [data, setdata]= useState([1,2,3,4,5,6])
 
//   return (
//     <div>
//         {data.map((val)=>(
//             <h1>data={val}</h1>

//         )
//         )}
//     </div>
//   )
// }


export const MapData = () => {
 const [data, setdata]= useState([{id:1,name:"shaheed"},
    {id:2,name:"hashir"},
    {id:3,name:"shijil"},
    {id:4,name:"afnan"},
])

    function del(id) {
        let res=data.filter((v)=>v.id!=id)
        setdata(res)
        }

 
  return (
    <div>
        {data.map((val,index)=>(
            <div key={index}>
            <h1 >data={val.name}</h1>
            <p >index is:{index}</p> 
            <button onClick={()=>del(val.id)}>Delete</button>
           
            
</div>

        ))
        }
    </div>
  )
}
