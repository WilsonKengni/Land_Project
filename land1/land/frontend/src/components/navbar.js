import React from "react";
import { useState } from "react";
import profile00 from '../images/profile00.gif'


function Navbar0(){

    const [ShowLinks, setShowLinks] = useState(false);

    const handleShowLinks = () => {
        setShowLinks(!ShowLinks);
    }

    return(
        <>
            
            <nav className={`container navbar ${ShowLinks ? "show_nav": "hide_nav"}`}>
                <div>
                <ul className="navbar_links"> 

                    <li className="navbar_items slideInDown-1 ">
                        <a href="/" className="navbar_link "> Accueil </a>
                    </li>

                    <li className="navbar_items slideInDown-2 ">
                        <a href="http://localhost:3000/Dashboard" className="navbar_link"> Terrains </a>
                    </li>

                    <li className="navbar_items slideInDown-3">
                        <a href="http://localhost:3000/Notaires" className="navbar_link"> Notaires </a>
                    </li>

                    <li className="navbar_items slideInDown-4">
                        <a href="http://localhost:3000/Geometres" className="navbar_link"> Geometres </a>
                    </li>

                    <li className="navbar_items slideInDown-5">
                        <a href="http://localhost:3000/terrainList" className="navbar_link"> Poster un Terrain </a>
                    </li>
                </ul> 
                <button className=" navbar_burger" onClick={handleShowLinks} > 
                    <span className="burger_bar"> </span>
                </button>
                </div>
                <div> <img src={profile00} width="50" height="50" alt="img" /> </div>
                
                
            </nav>
            
            
        </>
    );
}

export default Navbar0;