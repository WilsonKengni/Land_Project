import { useState } from "react";
import React from "react";
import axios from "axios";
import profile from "../images/profile.jpeg";
import bootstrap from "bootstrap/dist/css/bootstrap.min.css";

const SignUpForm = function () {
  const [user, setUser] = useState({
    name: "",
    surname: "",
    e_mail: "",
    password: "",
  });

  const submitForm = async (e) => {
    e.preventDefault();
    try {
      const reponse = await axios.post("http://localhost:3000/", { user });
      console.log("user Added successfully...");
    } catch (error) {
      console.error("Error user can not be added", error);
    }
  };

  return (
    <>
      <div className="container">
        <img scr={profile} alt="logo" width="400px"></img>
        <form className="mt-3" onSubmit={submitForm}>
          <div>
            <label> name </label>
            <input
              type="text"
              class="form-control"
              value={user.name}
              onChange={(e) => setUser(e.target.value)}
            />
          </div>
          <div>
            <label> surname </label>
            <input
              type="text"
              class="form-control"
              value={user.surname}
              onChange={(e) => setUser(e.target.value)}
            />
          </div>
          <div>
            <label> e_mail </label>
            <input
              type="email"
              class="form-control"
              value={user.e_mail}
              onChange={(e) => setUser(e.target.value)}
            />
          </div>
          <div>
            <label> password </label>
            <input
              type="password"
              class="form-control"
              value={user.password}
              onChange={(e) => setUser(e.target.value)}
            />
          </div>
          <div className="mt-3 myContainer">
            <button className="btn" type="reset">
              {" "}
              Effacer{" "}
            </button>
            <button className="btn" type="submit">
              Envoyer
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default SignUpForm;
