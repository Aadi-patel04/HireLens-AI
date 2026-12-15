import "../../../style/auth.form.scss";
import { useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import { useNavigate } from "react-router";
const Register = () => {

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();
    const{loading, handleRegister} = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        await handleRegister(username, email, password);

        navigate("/");  // Navigate to home page after successful registration

        // Handle registration logic here
    }

    if(loading){
        return <main>
            <h1>Loading</h1>
            </main>
    }

    return (
        <main>
            <div className="form-container">
                <h1>Register</h1>

                <form onSubmit={handleSubmit}>

                    <div className="input-group">
                        <label htmlFor="username">Username</label>
                        <input type="text" id="username" name="username" 
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter your username" />
                    </div>

                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" name="email" 
                        value={email}
                        onChange={(e)=>
                            setEmail(e.target.value)
                        }
                        placeholder="Enter your email" />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" name="password" 
                        value={password}
                        onChange={(e)=>
                            setPassword(e.target.value)
                        }
                        placeholder="Enter your password" />
                    </div>

                    <button className="btn btn-primary" type="submit">Register</button>

                </form>

                <p>Already have an account? <Link to={"/login"}>Login</Link></p>
            </div>
        </main>
    )
}

export default Register
