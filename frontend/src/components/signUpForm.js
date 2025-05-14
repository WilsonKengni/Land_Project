import { useState } from "react";
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import axios from 'axios';
import bootstrap from "bootstrap/dist/css/bootstrap.min.css";
import profile00 from '../images/profile00.gif';
import login from '../images/login.jpg';

const SignUpForm = function(){
  const [user, setUser] = useState({
    name : "",
    surname : "",
    e_mail : "",
    password : ""
  });

  const [message, setMessage]= useState("");

  const submitForm = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3000/users/userAccount', {user})
      setMessage("Utilisateur cree avec succes...");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <>
    <div className="container">
    <center><img
            src={profile00}
            width="200px"
            height="200px"
            alt="login_image"
          ></img></center>
    <form  className="mt-3" onSubmit={submitForm}>
        <div>
          <label> nom   </label>
          <input type="text"  class = "form-control" value={user.name} onChange={(e) => setUser(e.target.value)}/>
        </div>
        <div>
          <label> prenom   </label>
          <input type="text"  class = "form-control" value={user.surname} onChange={(e) => setUser(e.target.value)}/>
        </div>
        <div>
          <label> e_mail   </label>
          <input type="email" class = "form-control" value={user.e_mail} onChange={(e) => setUser(e.target.value)}/>
        </div>
        <div>
          <label> mot de passe   </label>
          <input type="password"  class = "form-control" value={user.password} onChange={(e) => setUser(e.target.value)}/>
        </div>
        {message && <div className="alert alert-primary"> {message} </div>}
        <div className="mt-3 myContainer">
          <button className="btn" type = 'reset'> Effacer </button>
          <button className="btn" type = 'submit'>Envoyer</button>
        </div>
        
      </form>
    </div>
    
    </>
  );


}

export default SignUpForm;