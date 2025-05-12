import React from "react";
import ReactDOM from "react-dom/client";
import SignUpForm from "./components/signUpForm.js";

const root = ReactDOM.createRoot(document.getElementById("root"));

export default function App() {
  return (
    <>
    <SignUpForm />
    </>
  );
}

root.render(<App />);
