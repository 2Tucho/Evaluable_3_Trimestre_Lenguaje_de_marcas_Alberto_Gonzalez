import {} from "react";
import "./App.css";
import Card from "./Components/Card";

function App() {

  return (
    <>
      <Card logo="logo1.png" 
            titulo="Guns N' Roses" 
            descripcion={`Guns N' Roses es una icónica banda estadounidense de hard rock formada en Los Ángeles en 1985.\nSon conocidos por su sonido crudo y emotivo, y por su mezcla de hard rock con influencias del blues y el punk.`}>
      </Card>
    </>
  )
}

export default App;
