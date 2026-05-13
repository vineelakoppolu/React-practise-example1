import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Card from './Card.jsx'
import List from './List.jsx'
import Counter from './Counter.jsx'
import Toggle from './Toggle.jsx'
import Inputbutton from './input_and_button.jsx'
import Greeting from './greeting/greeting.jsx'
import App1 from './greeting/Card.jsx'
import Nested from './greeting/Nested.jsx'
import Button from './props/Button.jsx'
import Profile from './props/Profile.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <Card title="Software" description="jhndkjfhew" price={100}/> */}
    {/* <Counter />
    <Toggle /> */}
    {/* <List /> */}
    {/* <Form /> */}
    {/* <Inputbutton /> */}
    <Greeting name="vineela1" />
    <App1 />
    <Nested />
    <Profile />
    <Button />

  </StrictMode>,
)

// import { createRoot } from 'react-dom/client'

// createRoot(document.getElementById('root')).render(
//   <h1>Hello React!</h1>
// )  
