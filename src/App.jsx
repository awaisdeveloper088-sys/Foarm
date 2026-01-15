import { useState } from 'react'
import './App.css'
import Home from './Components/Home';

function App() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form is submitted");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Phone:", phoneNumber);

    setName("");
    setEmail("");
    setPhoneNumber("");
  };

  return (
    <>
      <Home />

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />

        <input
          type="email"
          placeholder="Enter your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />

        <input
          type="text"
          placeholder="Enter your phone number"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
        />
        <br />

        <button type="submit">Submit</button>

       

      </form>
    </>
  );
}

export default App;
