import React from "react";
import { useState, useEffect } from "react";
import profile00 from '../images/profile00.gif'
import Navbar from "./navbar";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function HomePage(){

    const [datas, setData] = useState([]);
    const [search, setSearch] = useState();

    const handleSearch = (e) => {
        
        let value = e.target.value;
        setSearch(value);
        
    }
    console.log(setSearch);

    const InfoTerrain = useNavigate("");

    useEffect(() => {
        axios.get('http://localhost:3001/titres/titreFoncier')
        .then(response => {setData(response.data);
            console.log('La liste a ete recuperee avec succes');
        })
        .catch(error => {console.log('Erreur lors du chargement des geometres', error);}
        )
      }, []
    )


    return(
        <>
            < Navbar />              
            <main className="main container">

            <div className="searchBar container">
            <input type="text" 
                   id="search" 
                   name="true"
                   className = "form-control" 
                   placeholder="Rechercher"
                   onChange={handleSearch} />
            </div>
            
            <div>
                <ul className="HomePage-ul">
                    <li> 
                        <img src={profile00} width="150px" height= "150px" /> <br></br>
                        <center><button className="btn"> Notaires </button> </center>
                    </li>
                    <li> 
                        <img src={profile00} width="150px" height= "150px" /> <br></br>
                        <center><button className="btn"> Geometres</button> </center>
                    </li>
                </ul>
            </div>

            <div>
                
            </div>
                
            </main>
        </>
    );
}

export default HomePage;