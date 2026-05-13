function App(props) {
    return <h1>Hello {props.name}! you are {props.age} years old</h1>
  }

  
  export default function Greeting() {
    return (
      <div>
        <App  name="Vineela" age="24"/>
        <App name="Kalyan" age="26"/>
      </div>
    )
  }