import React, { useState } from 'react'

const Login = () => {
    const [credentials, setCredentials]=useState({username:'', password:''});
    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log(credentials);
    }
  return (
    <div>
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder='Username' value={credentials.username} onChange={(e)=> setCredentials({...credentials, username: e.target.value})} />
            <input type="text" placeholder='Password' value={credentials.password} onChange={(e)=> setCredentials({...credentials, password: e.target.value})} />
            <button type="submit">Login</button>
        </form>
    </div>
  )
}

export default Login