
import React, { useState } from "react";
import './../styles/App.css';
import Login from "./Login";

const App = () => {
  const [isLoggedIn,setIsLoggedIn]=useState(false);
  const handleLogin=()=>{
    setIsLoggedIn(true);
  }

  return (
    <div>
        {/* Do not remove the main div */}
        {
          isLoggedIn?
          <h1>You are logged in!</h1> :
          <Login  isLoggedIn={isLoggedIn} onLogIn={handleLogin}/>
        }
    </div>
  )
}

export default App
