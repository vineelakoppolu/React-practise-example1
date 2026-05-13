import { useState } from "react";

function Fruits() {
    const [fruits, setFruits] = useState(["Apple", "Banana", "Mango"]);
    const [input, setInput] = useState("")

    function deleteFruit(removeindex){
       const updatefruits=fruits.filter((fruit, index)=> removeindex!==index)
       setFruits(updatefruits)
    }

    function addfruit(){
        if(input.trim()===""){
            return
        }
        const newfruit =[...fruits, input ]
        setFruits(newfruit)

    }
    return (
          
        <div>
            <ul>
           {fruits.map((fruit, index) => 
           <li key={index}>{fruit}
            {<button onClick={()=>deleteFruit(index)}>Delete</button>}
            {<button onClick={()=>deleteFruit(index)}>Edit</button>}
            </li>)}
        </ul>
        <input type="text" placeholder="add fruit" value={input} onChange={e=>setInput(e.target.value)} />
        <button onClick={()=>addfruit()}>Add</button>
        </div>
        
    )
  
}
export default Fruits