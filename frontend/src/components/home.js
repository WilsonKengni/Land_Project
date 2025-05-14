import React from "react";
import { Link } from "react-router-dom";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import SignUpForm from "./signUpForm";
import LoginForm$ from "../components/loginForm";
import home from "../images/home.jpg";
import "../components/loginForm";
import LoginForm from "../components/loginForm";
import GeometreInfo from "./Info_Geometres"

const Home = function() {
    const SignUpNavigate = useNavigate();
    const LoginNavigate = useNavigate();

    return(
        <>
            <div className="container home_div_container">
                <img src={home} alt="Home_Image"></img>
                <div className="border rounded-4 p-3 home_text_div">
                    <h1> BIENVENUE ! </h1>
                    <p>
                        Connectez-vous à votre compte ou vous pouvez
                        créer un nouveau compte dans notre application
                    </p>
                </div>
                <div className="home_btn_div "> 
                    <button onClick={() => LoginNavigate('/Geometres')}>Se connecter</button>
                    <button onClick={() => SignUpNavigate('/Notaires')}> Créer un compte </button>
                </div>
                
            </div>
        </>
    )
}

export default Home;