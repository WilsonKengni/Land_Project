import React from "react";
import { useNavigate } from "react-router-dom";
import geometre from '../images/profile.gif'
import home from '../images/home.jpg';
import suggest from '../images/OIP (5).jpeg'

const HomePage = () => {
    const handleClick = useNavigate();
    return (
        <>  
            
            <div className="container bg-white rounded">
                <img src={home} width="100%" alt="home"></img>
                <p className="bg-light border rounded p-2 text-center"> 
                    Consultez la liste de nos terrains en vente ou alors contactez
                    des notaires (et ou des géomètres) pour vous aider dans le processus d'achat de votre
                    terrain
                </p>
                <div className="row homeRow">
                    <div className="col-5 bg-white border rounded ">
                        <img src={geometre} height="200px" width="200px" alt="geometre"></img>
                        <button className="btn mt-3 mb-2" onClick={() => handleClick("/listGeometre")}>Geometre</button>
                    </div>
                    <div className="col-1"></div>
                    <div className="col-5 bg-white border rounded">
                        <img src={geometre} height="200px" width="200px" alt="geometre"></img>
                        <button className="btn mt-3 mb-2" onClick={() => handleClick("/listNotaire")}>Notaires</button>
                    </div>
                </div>
                <div className="suggestCont">
                    <button className="btn mt-5 mb-3 border rounded p-2 shadow " onClick={() => handleClick("/terrainForm")}>Mettre un terrain en vente</button>
                    <button className="btn mb-3 border rounded p-2 shadow " onClick={() => handleClick("/terrainList")}>Voir La liste des terrains disponible</button>
                </div>          
            </div>
        </>
    )
}

export default HomePage;