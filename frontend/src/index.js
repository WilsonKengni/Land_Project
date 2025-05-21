import React from "react";
import { BrowserRouter, Routes, Route, Switch } from "react-router-dom";
import ReactDOM from "react-dom/client";
import LoginForm from "./components/loginForm.js";
import SignUpForm from "./components/signUpForm.js";
import Home from "./components/home.js";
import NotaireList from "./components/List_Notaire.js";
import GeometreList from "./components/List_Geometres.js";
import InfoGeometre from "./components/Info_Geometres.js";
import InfoNotaire from "./components/Info_Notaires.js";
import Dashboard from "./components/dashboard.js";
import HomePage from "./components/HomePage.js";
import SendLandPost from "./components/LandSend.js";
import InfoTerrain from "./components/InfoTerrain.js";
const root = ReactDOM.createRoot(document.getElementById("root"));

export default function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Switch>
        <Route path="/" element = { <Home />} />
        <Route path="/SignUp" element = { <SignUpForm/>}/>
        <Route path="/Login" element = { <LoginForm />}/>
        <Route path="/Notaires" element = { <NotaireList /> } />
        <Route path="/Geometres" element = { < GeometreList/> } />
        <Route path="/InfoGeometre" element = { <InfoGeometre /> } />
        <Route path="/InfoNotaire" element = { <InfoNotaire /> } />
        <Route path= "/Dashboard" element = { <Dashboard /> } />
        <Route path="/HomePage" element = { <HomePage /> } />
        <Route path="/LandSend" element = { <SendLandPost />} />
        <Route path="/InfoTerrain" element = { < InfoTerrain />} />
        </Switch>

      </Routes>
    </BrowserRouter>
    
    </>
  );
}

root.render(<App />);
