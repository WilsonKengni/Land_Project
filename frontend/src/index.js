import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ReactDOM from "react-dom/client";
import LoginForm from "./components/loginForm.js";
import SignUpForm from "./components/signUpForm.js";
import Home from "./components/home.js";
import NotaireList from "./components/List_Notaire.js";
import GeometreList from "./components/List_Geometres.js";
import InfoGeometre from "./components/Info_Geometres.js";
import InfoNotaire from "./components/Info_Notaires.js";
const root = ReactDOM.createRoot(document.getElementById("root"));

export default function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element = { <Home />} />
        <Route path="/SignUp" element = { <SignUpForm/>}/>
        <Route path="/Login" element = { <LoginForm />}/>
        <Route path="/Notaires" element = {<NotaireList />} />
        <Route path="/Geometres" element = {< GeometreList/>} />
        <Route path="/InfoGeometre" element = {<InfoGeometre />} />
        <Route path="/InfoNotaire" element = {<InfoNotaire />} />


      </Routes>
    </BrowserRouter>
    
    </>
  );
}

root.render(<App />);
