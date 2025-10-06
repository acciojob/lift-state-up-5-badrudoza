import { useState } from "react";

function Login({isLogin,onLogin})
{
    const [username,setUsername]=useState("");
    const [password,setPassword]=useState("");

    const handlesubmit=(e)=>{
        e.preventDefault();
        onLogin();
    };

    return
    (
        <div>
            <form onSubmit={handlesubmit}>

                <label for="user">Username:</label>
                <input id="user" type="text" value={username} onChange={(e)=>setUsername(e.target.value)} required/> <br />

                <label for="pass">Password:</label>
                <input id="user" type="passsowrd" value={password} onChange={(e)=>setPassword(e.target.value)} required/> <br />

                <button>Login</button>
            </form>
        </div>
    );
}

export default Login;