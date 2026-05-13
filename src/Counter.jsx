import { useState } from "react";

function Counter(){

    const[count, setCount] = useState(0);
    function decrease(){

        if(count>0){
            setCount(count-1)
        }
    }

    // The problem is that a React component's return statement must have a single parent element.
    // To fix this, wrap both <h1> and <button> in a single enclosing element, such as a <div>:
    return(
        <div>
            <h1>{count}</h1>
            <button onClick={() => setCount(count+1)} style={{margin:"20px", height:"30px", width:"150px", border:"none", backgroundColor:"lightblue"}}>Increase</button>
            <button onClick={decrease} style={{margin:"20px", height:"30px", width:"150px", border:"none", backgroundColor:"lightblue"}}>Decrease</button>
            <button onClick={() => setCount(0)} style={{margin:"20px", height:"30px", width:"150px", border:"none", backgroundColor:"lightblue"}}>Reset</button>
        </div>
    );
}

export default Counter;