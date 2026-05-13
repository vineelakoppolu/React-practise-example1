import { useState } from "react"

function Toggle(){
const[isOn, setIsOn] = useState(false)


return (
    <div>
        <h1 style={{color:isOn?"green":"red"}}>{isOn? "ON": "OFF"}</h1>
        <button onClick={ () =>setIsOn(prev=>!prev)}>Toggle</button>
    </div>
)
}

export default Toggle;