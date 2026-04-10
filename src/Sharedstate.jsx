/*Shared State : Parent Component ke state ko kisi another component me value change hoga or 
usko display kisi or component me kaarta hai*/

import { useState } from "react";

function Child({changevalue}){  //inthis component Update Value
    const valuehandle=()=>{
        changevalue((prev)=>prev+1);
    }
    return (
        <>
            <button onClick={valuehandle}>Click</button>
        </>
    )
}

function Subchild({count}){  //in this component Display Component
    return (
        <h3>Count : {count}</h3>
    )
}


function Sharedstate(){  //parent Component
    const [count,setCount]=useState(0);
    return (
        <>
            <Child changevalue={setCount}/>
            <Subchild count={count} />
        </>
    )
}
export default Sharedstate;