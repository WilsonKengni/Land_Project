import React from "react";
import { useNavigate } from "react-router-dom";
import home from "../images/home.jpg";
import "../components/loginForm";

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
                    <button onClick={() => LoginNavigate('/HomePage')}>Se connecter</button>
                    <button onClick={() => SignUpNavigate('/SignUp')}> Créer un compte </button>
                </div>
                
            </div>
        </>
    )
}

export default Home;