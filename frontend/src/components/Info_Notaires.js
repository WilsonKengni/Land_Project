import React from "react";
import NotaireList from "./List_Notaire";
import { useLocation } from "react-router-dom";
import profile00 from "../images/profile00.gif"

function InfoNotaire (){

    const InfoNotaireLocation = useLocation();
    const { notaire } = InfoNotaireLocation.state || {};

    return (
        <>
        
            <center> 
                    <img src={profile00} width="150px" height= "150px" /> <br></br>  
                    <h2> { notaire.nom} </h2>      
            </center>
            <div className=" container border shadow GeometreCont">
                <ul>
                    <li><b> Cabinet : </b> { notaire.cabinet } </li>
                    <li><b> Adresse : </b> { notaire.adresse } </li>
                    <li><b> email :</b> { notaire.email } </li>
                    <li><b> Telephone : </b> { notaire.telephone } </li>
                    <li><b> Specialite :</b> { notaire.specialite } </li>
                    <li><b> Numero_insee :</b> { notaire.numero_insee } </li>
                    <li><b> Langues : </b> { notaire.langues.map( langue => ( <> "{langue}"</>)) }</li>
                    <li><b> Villes deservies : </b> { notaire.villes_deservies.map( ville => ( <> "{ ville }"  </>)) } </li>
                </ul>
            </div>
        
            
        </>
    );
}

export default InfoNotaire;