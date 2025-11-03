import { useState } from "react";
import { useNavigate } from "react-router-dom";
import React from "react";
import axios from 'axios';
import bootstrap from "bootstrap/dist/css/bootstrap.min.css";
import profile00 from '../images/profile00.gif';


const SignUpForm = function(){
  const [name, setName ] = useState('');
  const [surname, setSurname ] = useState();
  const [e_mail, setE_mail] = useState('');
  const [password, setPassword ] = useState('');
  const [message, setMessage]= useState("");

  const userData = {
    name: name,
    surname: surname,
    e_mail: e_mail,
    password: password
  }


  const submitForm = async (e) => {
    e.preventDefault();
      axios
      .post("http://localhost:3000/users/userAccount", userData)
      .then((response) => {
        setMessage("Création d'un compte avec succès...");
      })
      .catch((error) => {
        setMessage(error.response.data.message);
      });
  
  };

  const handleClick = useNavigate();

 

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
          <input type="text"  class = "form-control" value={name} onChange={(e) => setName(e.target.value)}/>
        </div>
        <div>
          <label> prenom   </label>
          <input type="text"  class = "form-control" value={surname} onChange={(e) => setSurname(e.target.value)}/>
        </div>
        <div>
          <label> e_mail   </label>
          <input type="email" class = "form-control" value={e_mail} onChange={(e) => setE_mail(e.target.value)}/>
        </div>
        <div>
          <label> mot de passe   </label>
          <input type="password"  class = "form-control" value={password} onChange={(e) => setPassword(e.target.value)}/>
        </div>
        {message && <div className="alert alert-primary"> {message} </div>}
        <div className="mt-3 myContainer">
          <button className="btn" type = 'submit' onClick={ () => handleClick('/HomePage') } >Envoyer</button>
        </div>
        
      </form>
    </div>
    
    </>
  );


}

export default SignUpForm;