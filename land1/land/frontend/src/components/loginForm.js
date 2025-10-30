import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import login from "../images/login.jpg";
import "../style.css";



export default function LoginForm() {

  const [e_mail, setE_mail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleClick = useNavigate();
  

  const handleLogin = (e) => {
    e.preventDefault();
    const userData = {
      e_mail: e_mail,
      password: password,
    };

    axios
      .post("http://localhost:3000/users/login", userData)
      .then((response) => {
        localStorage.setItem('token', response.data.token);
        setMessage("Connexion réussi ! votre token est : " + response.data.token);
        handleClick("/homePage");
      })
      .catch((error) => {
        setMessage(error.response.data.message);
      });
  };

  return (
    <>
      <div className="container mt-5">
        <div className="imgContainer">
          <img
            className="myimg"
            src={login}
            width="100px"
            height="100px"
            alt="login_image"
          ></img>{" "}
        </div>
        <h1 className="text-center">Se Connecter </h1>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Addresse e-mail </label>
            <input
              className="form-control"
              type="email"
              value={e_mail}
              onChange={(e) => setE_mail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Mot de passe</label>
            <input
              className="form-control"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          { message && <div className="alert alert-info text-wrap text-break"> {message} </div> }
          <div className="btnContainer">
            <button className="btn " type="submit">
              Envoyer
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
