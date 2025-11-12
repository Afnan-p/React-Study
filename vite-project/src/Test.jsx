import React, { useState } from "react";
const Test=({count,setCount})=>{
// const Test=()=>{
//  const [Temp, setTemp]= useState(10)
//   const [dec, setdec] = useState(10)

    // console.log(Temp,"===temp");

    function dec() {
        if(count>1){
        setCount(count-1)
        }
    }
    
    return(  
           <>
    <div><b>Test</b>
   <h1>Vite + React</h1>
</div>
<div className="btn">
    {/* <button onClick={()=>setTemp((Temp)=>Temp-1)}> */}
     <button onClick={dec}>
        count is {count} 
    </button>
    
<br></br>
<br></br>
{/* ternery operation */}
    new button
    <button onClick={()=>setCount((count)=>count<10?++count:count)}>
        count is {count} 
</button>
</div>
  </>
)
}
      
// 

//props value passed>>>>>>>>>>>>>>
//     function app({count}) {
//         setTemp(count+1)
       
//     }
    
//     return(  
//            <>
//     <div><b>Test</b>
//    <h1>PROPS</h1>
// </div>
// <div className="btn">
//     <button onClick={COUNT}>
//         count is {Temp}
//     </button>
// </div>
//   </>
// )
      
export default Test