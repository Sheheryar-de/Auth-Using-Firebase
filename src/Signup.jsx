import "./App.css";
import { useEffect, useState } from "react";
import { auth } from "./firebase";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
} from "firebase/auth";
import { Link, useNavigate } from 'react-router-dom';

function Signup() {
const history = useNavigate()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullname, setFullName] = useState("");

//   const [user, setUser] = useState("");

  const signup = (e) => {
    e.preventDefault();

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        console.log(userCredential);
        history('/home')
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorCode, errorMessage);
        if (error.code == "auth/email-already-in-use") {
          alert("The email address is already in use");
        } else if (error.code == "auth/invalid-email") {
          alert("The email address is not valid.");
        } else if (error.code == "auth/operation-not-allowed") {
          alert("Operation not allowed.");
        } else if (error.code == "auth/weak-password") {
          alert("The password is too weak.");
        }
      });
    //   useEffect(() => {
    //     const unsubscribe =  onAuthStateChanged((user) => {
    //       setUser(user);
    //     });
    //     return unsubscribe;
    //   }, []);

  };
  return (
    <>
      <div className="form_container">
        <form onSubmit={signup} className="form">
          <h1 className="title">SignUp</h1>
          <input
            className="input email"
            type="text"
            name="fullname"
            placeholder="Enter Full Name:"
            onChange={(e) => {setFullName(e.target.value)}}
          />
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
              SignUp
            </button>
          </div>
          <p className="account">
            Already have an account! <Link to={'/login'}>Login</Link>
          </p>
        </form>
      </div>
    </>
  );
}

export default Signup;
