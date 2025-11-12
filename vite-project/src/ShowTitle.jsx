import { useState } from "react"

export const ShowTitle = () => {
  const [data1, setdata1]= useState("")
 const [data, setdata]= useState([{id:1,title:"shaheed",contant:"Excelent"},
    {id:2,title:"hashir",contant:"--------------"},
    {id:3,title:"shijil",contant:"............"},
    {id:4,title:"afnan",contant:"++++++++++"},
])

// res = [{id:3,title:"shijil",contant:"Excelent"}]

  
    function show(id) {
        let res=data.filter((v)=>v.id==id)
        let res1=res[0].contant
        setdata1(res1)
       
        }

 
  return (
    <div>
      {
        data1 && <h1>{data1}</h1>
      }
        {data.map((val,index)=>(
            <div key={index}>
            <h1 >{val.title}</h1>
            <button onClick={()=>show(val.id)}>show</button>
           
            
</div>

        ))
        }
    </div>
  )
}
