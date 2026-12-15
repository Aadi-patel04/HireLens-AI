import "../../../style/auth.form.scss";
// import { useNavigate } from "react-router";
import { Link } from "react-router";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth.js";

const Login = () => {

    const navigate = useNavigate();
    const {loading, handleLogin} = useAuth();

    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit =  async (e) => {
        e.preventDefault();

        await handleLogin(email, password);
        
        navigate("/");  // NAvigate to home page after successful login
        // Handle login logic here
    }

    if(loading){
        return <main>
            <h1>Loading</h1>
            </main>
    }

  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>

            <form onSubmit={handleSubmit}>

                <div className="input-group">
                    <label htmlFor="username">Username</label>
                    <input type="text"
                     id="username" 
                     name="username" 
                     value={username}
                     onChange={(e)=>
                        setUsername(e.target.value)
                     }
                     placeholder="Enter your username"/>
                </div>
                
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email"  name="email" 
                    value={email}
                    onChange={(e)=>
                        setEmail(e.target.value)
                    }
                    placeholder="Enter your email"/>
                </div>

                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" 
                    value={password}
                    onChange={(e)=>
                        setPassword(e.target.value)
                    }
                    placeholder="Enter your password"/>
                </div>

                <button className="btn btn-primary" type="submit">Login</button>
                
            </form>
            <p>Don't have an account? <Link to={"/register"}>Register</Link></p>
            </div>
            
    </main>
  )
}

export default Login
