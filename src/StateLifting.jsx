//State Lifting : isme parent component ke variable ko child component se update kar sakte hai

import { useState } from "react"

function Anothercomponent({changevalue}){  //child Component
    return (
        <input type="text" onChange={(e)=>changevalue(e.target.value)}  />
    )
}

function StateLifting(){  //parent component
    const [name,setName]=useState("");
    return (

        <>
            <h3>My Name is : {name}</h3>
            <Anothercomponent changevalue={setName}/>
        </>
    )
}
export default StateLifting;