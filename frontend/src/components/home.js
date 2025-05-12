import React from "react";
import home from "../images/home.jpg";
import "../components/loginForm";

const Home = function() {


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
                    <button >Se connecter</button>
                    <button > Créer un compte </button>
                </div>
                
            </div>
        </>
    )
}

export default Home;