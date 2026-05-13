function Usercard(props){

    return (
        <div style={{ border: "1px solid gray", padding: "16px", margin: "8px" }}>
          <h2>{props.name}</h2>
          <p>Age: {props.age}</p>
          <p>City: {props.city}</p>
        </div>
      )
    }
export default function App1(){
    return(
     <div>
      <Usercard name="vineela" age="35" city="Hyderabad"/> 
      </div> 
    )
}