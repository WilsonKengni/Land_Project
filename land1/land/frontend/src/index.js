import React from "react";
import ReactDOM from "react-dom/client";
import Home from "./components/home.js";
import {Routes, Route, BrowserRouter } from "react-router-dom";

  import SignUpForm from "./components/signUpForm.js";
  import TerrainList from "./components/terrainList.js";
  import TerrainForm from "./components/terrainForm.js";
  import LoginForm from "./components/loginForm.js";
  import InfoGeometre from "./components/Info_Geometres.js";
  import InfoNotaire from "./components/Info_Notaires.js";
  import GeometreList from "./components/List_Geometres.js";
  import NotaireList from "./components/List_Notaire.js";
  import HomePage from "./components/home_page.js";
  import Map from "./components/map.js";

const root = ReactDOM.createRoot(document.getElementById("root"));

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/signup" element={<SignUpForm />}></Route>
          <Route path="/login" element={<LoginForm />}></Route>
          <Route path="/terrainList" element={<TerrainList />}></Route>
          <Route path="/listGeometre" element={<GeometreList />}></Route>
          <Route path="/listNotaire" element={<NotaireList />}></Route>
          <Route path="/infoGeometre" element={<InfoGeometre />}></Route>
          <Route path="/infoNotaire" element={<InfoNotaire />}></Route>
          <Route path="/map" element={<Map />}></Route>
          <Route path="/homePage" element={<HomePage />}></Route>
          <Route path="/terrainForm" element={<TerrainForm />}></Route>
        </Routes>
      </BrowserRouter>

    </>
  );
}

root.render(<App />);
