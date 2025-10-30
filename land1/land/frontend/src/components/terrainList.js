import React, { useState } from "react";
import { Carousel } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import '../terrainList.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import myPopup from '../images/téléchargement.png';

/**--------------------------------------------------------------------------------- */
const terrains = [
    {
        id: 1,
        title: "Terrain à vendre - 600 m²",
        images: ["/images/terrain1.jpeg", "/images/terrain2.jpeg", "/images/terrain3.jpeg", "/images/terrain4.jpeg"],
        description: " Terrain plat . prêt à construire. situé à 10 min du centre ville",
        price: "45 0000 FCFA",
        location: "Yaoundé",
        coordinates: [3.8480, 11.5021]
    },
    {
        id: 2,
        title: "Terrain à vendre - 600 m²",
        images: ["/images/terrain1.jpeg", "/images/terrain2.jpeg", "/images/terrain3.jpeg"],
        description: " Terrain plat . prêt à construire. situé à 10 min du centre ville",
        price: "45 0000 FCFA",
        location: "bertoua",
        coordinates: [3.8480, 11.5021]
    },
    {
        id: 2,
        title: "Terrain à vendre - 600 m²",
        images: ["/images/terrain1.jpeg", "/images/terrain2.jpeg", "/images/terrain3.jpeg"],
        description: " Terrain plat . prêt à construire. situé à 10 min du centre ville",
        price: "45 0000 FCFA",
        location: "bertoua",
        coordinates: [3.8480, 11.5021]
    },
    {
        id: 2,
        title: "Terrain à vendre - 600 m²",
        images: ["/images/terrain1.jpeg", "/images/terrain2.jpeg", "/images/terrain3.jpeg"],
        description: " Terrain plat . prêt à construire. situé à 10 min du centre ville",
        price: "45 0000 FCFA",
        location: "bertoua",
        coordinates: [3.8480, 11.5021]
    }
] 


/**--------------------------------------------------------------------------------- */

const TerrainList = () => {
    const [search, setSearch] = useState("");
    const handleClick = useNavigate();
    
    const filteredTerrains = terrains.filter((terrain) =>
    `${terrain.location} ${terrain.price}`.toLocaleLowerCase().includes(search.toLocaleLowerCase()));

    return (
        <>
            <div className="terrain-list container py-3">
                <h3 className="mb-4 text-center text-success">Terrains disponibles</h3>

                {/**Barre de recherche */}
                <div className="mb-4">
                    <input type="text"
                        className="form-control"
                        placeholder="Rechercher par ville ou prix"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)} />
                </div>

                <div className="col container0">
                    {filteredTerrains.map((terrain) => (
                        <div key={terrain.id}
                        className="carousel md-6 mb-4 shadow">
                            <div className="card terrain-card shadow-sm">
                                <Carousel interval={3000}>
                                    {terrain.images.map((img, index) => (
                                        <Carousel.Item key={index}>
                                            <img className="d-block w-100 terrain-img"
                                            src={img}
                                            alt={`Vue ${index + 1}`}/>
                                        </Carousel.Item>
                                    ))}
                                </Carousel>
                                <div className="card-body">
                                    <h5 className="card-title">{terrain.title} </h5>
                                    <p className="card-text">
                                        <strong>Localisation :</strong> {terrain.location} 
                                        <br />
                                        <strong>Prix :</strong> {terrain.price} <br />
                                        <img src={myPopup} height="50px" width="50px" onClick={() => {handleClick("/map")}}></img>
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}

                    {filteredTerrains.length === 0 && (
                        <div className="col-12 text-center text-muted">
                            Aucun terrain ne correspond à la recherche
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default TerrainList