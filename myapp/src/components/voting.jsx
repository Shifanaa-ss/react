import { useState } from "react";

function Voting(){

    const[name,setName]=useState('')
    const[age,setAge]=useState(0)
    const[msg,setMsg]=useState('')

    return(
        <div>
            <h1>voting</h1>
            <input type="text" placeholder='enter your name' onChange={(e)=>setName(e.target.value)}/>
         <h3>your name is: {name} </h3>
         <input type="text" placeholder="enter your age" onChange={(e)=>setAge(e.target.value)}/>
         <h3>your age is:{age}</h3>
         <button onClick={() => setMsg(age > 18 ? "eligible for voting": "not eligible for voting")}>submit</button>
         <p>eligibility:{msg}</p>
        </div>
    )
}
export default Voting