import React from "react";
import { useLocation } from "react-router-dom";
import GeometreList from "./List_Geometres";
import profile00 from "../images/profile00.gif"

function InfoGeometre (){

    const InfoGeometreLocation = useLocation();
    const { geometre } = InfoGeometreLocation.state || {} ;

    return (
        <>
        
            <center> 
                    <img src={profile00} width="150px" height= "150px" /> <br></br>  
                    <h2> { geometre.nom } </h2>      
            </center>
            <div className=" container border shadow GeometreCont">
                <ul>
                   
                    <li><b> Cabinet :  </b> { geometre.cabinet }</li>
                    <li><b> Adresse : </b> { geometre.adresse }</li>
                    <li><b> email :</b> { geometre.email }</li>
                    <li><b> Telephone : </b> { geometre.telephone }</li>
                    <li><b> Specialite :</b> { geometre.specialite } </li>
                    <li><b> Numero_insee :</b> { geometre.numero_insee } </li>
                    <li ><b> Langues :  </b>  { geometre.langues.map( langue => ( <> "{langue}" </>))} </li>
                    <li><b> Villes deservies : </b> { geometre.villes_deservies.map( villes => ( <> "{villes}"</>)) } </li>
                </ul>
            </div>
        
            
        </>
    );
}

export default InfoGeometre;