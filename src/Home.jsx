import React from "react";
import { signOut } from "firebase/auth";
import { auth } from "./firebase";
import { useNavigate } from "react-router-dom";
function Home() {

    const history = useNavigate();

    const handleSignout = (e) =>{
        e.preventDefault();
        signOut(auth)
        .then(value =>{
            console.log(value, "value")
            history('/')
        })
    }

  return (
    <>
      <div>
        <h1>Hello</h1>
        <button type="submit" onClick={handleSignout}>Sign Out</button>
      </div>
    </>
  );
}
export default Home;