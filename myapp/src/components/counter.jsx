import { useState } from "react";

function Counter(){

     const[count,setCount]=useState(0)
     const[name,setName]=useState('')
   return(
     <div>
        <h1>Counter</h1>
        <button onClick={()=>setCount(count+1)}>Click</button>
        <button onClick={() => setCount(count > 0 ? count - 1 : 0)}>reduce</button>
        <p>Count is: {count} </p>

        <input type="text" placeholder='enter your name' onChange={(e)=>setName(e.target.value)}/>
         <h3>your name is: {name} </h3>
     </div>
    )
}
export default Counter