import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
//style
import '../map.css'
import 'bootstrap/dist/css/bootstrap.min.css';

//corriger les problèmes de marqueur
delete
L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-shadow.png'
})


function Map() {

    const terrain = {
        id: 1,
        title: "Terrain à vendre - 600 m²",
        description: " Terrain plat . prêt à construire. situé à 10 min du centre ville",
        price: "45 0000 FCFA",
        location: "Yaoundé",
        coordinates: [3.8480, 11.5021]
    };

    return(
        <>
            <div className="app-container">
                <div className="map-section">
                    <MapContainer 
                    center={terrain.coordinates}
                    zoom={13}
                    style={{height: '100%', width: '100%'}}>
                        <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
                            <Marker
                            position={terrain.coordinates}>
                                <Popup> {terrain.title} </Popup>
                            </Marker>
                    </MapContainer>
                </div>
                <div className="info-section container rounded shadow mt-3 p-4 bg-white">
                    <h3 className="text-primary">{terrain.title} </h3>
                    <p><strong>Lieu :</strong> {terrain.location} </p>
                    <p><strong>Description :</strong> {terrain.description} </p>
                    <p><strong>Prix :</strong> <span className="text-success">
                        {terrain.price}
                    </span> </p>
                </div>
            </div>
        </>
    )
}

export default Map;