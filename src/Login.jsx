import "./App.css";
import React, { useState } from "react";
import { auth } from "./firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";

function Login() {

    const history = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = (e) => {
        e.preventDefault();
    
        signInWithEmailAndPassword(auth, email, password)
          .then((userCredential) => {
            alert("SignIn Successful")
            console.log(userCredential);
            history('/home')
          })
    
          .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            console.log(errorCode, errorMessage);

            }
          );
      };

    return(
    <>
    <div className="form_container">
        <form onSubmit={login} className="form">
          <h1 className="title">LogIn</h1>
          <input
            className="input email"
            type="email"
            name="email"
            required
            value={email}
            placeholder="Enter Email:"
            onChange={(e) => {
              setEmail(e.target.value);
            }}
          />
          <input
            className="input password"
            type="password"
            name="password"
            required
            value={password}
            placeholder="Enter Password:"
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
          <div className="buttons">
            <button className="submit_button" type="submit">
              Log In
            </button>
          </div>
          <p className="account">Need an account! <Link to={'/'}>Sign Up</Link></p>

        </form>
      </div>
    </>
    );
}
export default Login;