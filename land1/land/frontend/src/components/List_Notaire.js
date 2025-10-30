import React, { useState, useEffect } from "react";
import profile00 from '../images/profile00.gif'
import { useNavigate } from "react-router-dom";
import axios from 'axios';

/*const Notaires = [
  {id : "1",  nom : "Maitre Adele Mbarga", cabinet : "Etude Mbarga & Associes" ,adresse : "Avenue chales de Gaulle, Bertoua", telephone : "+237 699 12 34 56", email : "cabinetmbarga@notaire-est.cm", specialite : " Succession familiales", numero_insee : "NOT-EST-001", langues : ["Francais","Ewondo","Fulfulde"], villes_deservies : ["Bertoua", "Garoua-Boulai"] },
  {id : "2",  nom : "Maitre Ibrahim Nganjou", cabinet : "Ngnajou Notarial" ,adresse : "Rue du commerce Batouri", telephone : "+237 677 89 01 23", email : "ibrahim.ngnadjou@notaire-est.cm", specialite : " Actes Immobiliers", numero_insee : "NOT-EST-002", langues : ["Francais","Arabe","Baya"], villes_deservies : ["Batouri", "Yokadouma"] },
  {id : "3",  nom : "Maitre Leonie Ndongo", cabinet : "Cabinet Ndongo" ,adresse : "Carrefour Marche Central, Abong-Mbang", telephone : "+237 688 45 67 89", email : "leonie.ndongo@notaire-est.cm", specialite : " Contrats Agricoles", numero_insee : "NOT-EST-003", langues : ["Francais","Bulu","Bassa"], villes_deservies : ["Abong-Mbang", "Dimako"] },
  {id : "1",  nom : "Maitre Adele Mbarga", cabinet : "Etude Mbarga & Associes" ,adresse : "Avenue chales de Gaulle, Bertoua", telephone : "+237 699 12 34 56", email : "cabinetmbarga@notaire-est.cm", specialite : " Succession familiales", numero_insee : "NOT-EST-001", langues : ["Francais","Ewondo","Fulfulde"], villes_deservies : ["Bertoua", "Garoua-Boulai"] },
  {id : "2",  nom : "Maitre Ibrahim Nganjou", cabinet : "Ngnajou Notarial" ,adresse : "Rue du commerce Batouri", telephone : "+237 677 89 01 23", email : "ibrahim.ngnadjou@notaire-est.cm", specialite : " Actes Immobiliers", numero_insee : "NOT-EST-002", langues : ["Francais","Arabe","Baya"], villes_deservies : ["Batouri", "Yokadouma"] },
  {id : "3",  nom : "Maitre Leonie Ndongo", cabinet : "Cabinet Ndongo" ,adresse : "Carrefour Marche Central, Abong-Mbang", telephone : "+237 688 45 67 89", email : "leonie.ndongo@notaire-est.cm", specialite : " Contrats Agricoles", numero_insee : "NOT-EST-003", langues : ["Francais","Bulu","Bassa"], villes_deservies : ["Abong-Mbang", "Dimako"] },
  {id : "1",  nom : "Maitre Adele Mbarga", cabinet : "Etude Mbarga & Associes" ,adresse : "Avenue chales de Gaulle, Bertoua", telephone : "+237 699 12 34 56", email : "cabinetmbarga@notaire-est.cm", specialite : " Succession familiales", numero_insee : "NOT-EST-001", langues : ["Francais","Ewondo","Fulfulde"], villes_deservies : ["Bertoua", "Garoua-Boulai"] },
  {id : "2",  nom : "Maitre Ibrahim Nganjou", cabinet : "Ngnajou Notarial" ,adresse : "Rue du commerce Batouri", telephone : "+237 677 89 01 23", email : "ibrahim.ngnadjou@notaire-est.cm", specialite : " Actes Immobiliers", numero_insee : "NOT-EST-002", langues : ["Francais","Arabe","Baya"], villes_deservies : ["Batouri", "Yokadouma"] },
  {id : "3",  nom : "Maitre Leonie Ndongo", cabinet : "Cabinet Ndongo" ,adresse : "Carrefour Marche Central, Abong-Mbang", telephone : "+237 688 45 67 89", email : "leonie.ndongo@notaire-est.cm", specialite : " Contrats Agricoles", numero_insee : "NOT-EST-003", langues : ["Francais","Bulu","Bassa"], villes_deservies : ["Abong-Mbang", "Dimako"] },
  {id : "1",  nom : "Maitre Adele Mbarga", cabinet : "Etude Mbarga & Associes" ,adresse : "Avenue chales de Gaulle, Bertoua", telephone : "+237 699 12 34 56", email : "cabinetmbarga@notaire-est.cm", specialite : " Succession familiales", numero_insee : "NOT-EST-001", langues : ["Francais","Ewondo","Fulfulde"], villes_deservies : ["Bertoua", "Garoua-Boulai"] },
  {id : "2",  nom : "Maitre Ibrahim Nganjou", cabinet : "Ngnajou Notarial" ,adresse : "Rue du commerce Batouri", telephone : "+237 677 89 01 23", email : "ibrahim.ngnadjou@notaire-est.cm", specialite : " Actes Immobiliers", numero_insee : "NOT-EST-002", langues : ["Francais","Arabe","Baya"], villes_deservies : ["Batouri", "Yokadouma"] },
  {id : "3",  nom : "Maitre Leonie Ndongo", cabinet : "Cabinet Ndongo" ,adresse : "Carrefour Marche Central, Abong-Mbang", telephone : "+237 688 45 67 89", email : "leonie.ndongo@notaire-est.cm", specialite : " Contrats Agricoles", numero_insee : "NOT-EST-003", langues : ["Francais","Bulu","Bassa"], villes_deservies : ["Abong-Mbang", "Dimako"] },
  {id : "1",  nom : "Maitre Adele Mbarga", cabinet : "Etude Mbarga & Associes" ,adresse : "Avenue chales de Gaulle, Bertoua", telephone : "+237 699 12 34 56", email : "cabinetmbarga@notaire-est.cm", specialite : " Succession familiales", numero_insee : "NOT-EST-001", langues : ["Francais","Ewondo","Fulfulde"], villes_deservies : ["Bertoua", "Garoua-Boulai"] },
  {id : "2",  nom : "Maitre Ibrahim Nganjou", cabinet : "Ngnajou Notarial" ,adresse : "Rue du commerce Batouri", telephone : "+237 677 89 01 23", email : "ibrahim.ngnadjou@notaire-est.cm", specialite : " Actes Immobiliers", numero_insee : "NOT-EST-002", langues : ["Francais","Arabe","Baya"], villes_deservies : ["Batouri", "Yokadouma"] },
  {id : "3",  nom : "Maitre Leonie Ndongo", cabinet : "Cabinet Ndongo" ,adresse : "Carrefour Marche Central, Abong-Mbang", telephone : "+237 688 45 67 89", email : "leonie.ndongo@notaire-est.cm", specialite : " Contrats Agricoles", numero_insee : "NOT-EST-003", langues : ["Francais","Bulu","Bassa"], villes_deservies : ["Abong-Mbang", "Dimako"] }
];*/

function NotaireList(){

    const InfoNotaire = useNavigate();
    const [Notaires, setNotaire] = useState([]);

    useEffect(() => {
        const token = localStorage.getItem('token');
        axios.get('http://localhost:3001/notaires/notaireByNeighborhood', { headers: { Authorization: `Bearer ${token}`}})
            .then(response => {setNotaire(response.data);
                console.log("Chargement reussit avec succes");
            })
            .catch(error => {console.log("Erreur lors du chargement des notaires", error);});
    }, []);

    return(
        <div className="container">
            <center> <h1> Liste des Notaires </h1> </center>
            <ul>
                {Notaires.map( notaire =>(
                    <div className="NotaireCont border mb-1 shadow rounded">
                        <li key={notaire.id} onClick={ () => InfoNotaire('/InfoNotaire', { state : { notaire }})}> 
                            <img src={profile00} width="50px" height= "50px" alt="img"/>
                            {notaire.nom}
                            
                        </li>
                    </div>
                ))}
            </ul>
        </div>
    );
}

export default NotaireList;
