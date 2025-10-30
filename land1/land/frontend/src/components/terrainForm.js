import React, { useState } from "react";
import { Carousel } from "react-bootstrap";

const TerrainForm = () => {
    const [title, setTitle] = useState("");
    const [location, setLocation] = useState("");
    const [price, setPrice] = useState("");
    const [images, setImages] = useState([]);
    const [imagePreviews, setImagePreviews] = useState([]);

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        const previews = files.map((file) => URL.createObjectURL(file));
        setImagePreviews(previews);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(); //permet d'envoyer du text + fichier au backend

        formData.append("title", title);
        formData.append("location", location);
        formData.append("price", price);
        images.forEach((img, i) => formData.append(`images[${i}]`, img));

        //envoy vers le backend à faire ici
        console.log("Formulaire pret a etre envoy");

        //reset
        setTitle("");
        setLocation("");
        setPrice("");
        setImages([]);
        setImagePreviews([]);

    }

    return (
        <>
            <div className="container my-4">
                <h3 className="text-center mb-4">Mise en vente d'un terrain</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label>Titre du terrain</label>
                        <input type="text"
                            className="form-control"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required />
                    </div>
                    
                    <div className="mb-3">
                        <label>Localisation</label>
                        <input type="text"
                            className="form-control"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            required />
                    </div>

                    <div className="mb-3">
                        <label>Prix (FCFA)</label>
                        <input type="number"
                            className="form-control"
                            onChange={(e) => setPrice(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label>Images du terrain</label>
                        <input type="file"
                            className="form-control"
                            multiple
                            accept="image/*"
                            onChange={handleImageChange}
                            required
                        />
                    </div>

                    {/** Prévisualisation */}
                    { imagePreviews.length > 0 && (
                        <div className="mb-4">
                            <Carousel interval={3000}>
                                {imagePreviews.map((src, i) =>(
                                    <Carousel.Item key={i}>
                                        <img className="d-block w-100"
                                            src={src}
                                            alt={`preview-${i}`}
                                            style={{height: "200px", objectFit: "cover"}}
                                            />
                                    </Carousel.Item>
                                ))}
                            </Carousel>
                        </div>                        
                    )}
                    <button type="submit" className="btn w-100">Mettre en vente</button>
                </form>
            </div>
        </>
    )
}

export default TerrainForm