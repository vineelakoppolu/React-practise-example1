import { useState } from "react";

function Inputbutton() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
      });

     const [submittedData, setSubmittedData] = useState("")

     function handlechange(e){
        const{name, value} = e.target;

       
     setForm(prev => ({
        ...prev,
        [name]: value
      }));
    
     }

     function add(){
        setSubmittedData(form)
     }


  



  return (
    <div>
      <input 
        type="text" 
        name="name"
        onChange={handlechange}
      />
       <input 
        type="email" 
        name="email"
        onChange={handlechange}
      />
      <input 
        type="password" 
        name="password"
        onChange={handlechange}
      />
      
      <button type="submit" onClick={add}>Submit</button>
      {submittedData && (
        <div>
          <h1>Name: {submittedData.name}</h1>
          <h2>Email: {submittedData.email}</h2>
          <h3>Password: {submittedData.password}</h3>
        </div>
      )}
    </div>
  );
}
export default Inputbutton