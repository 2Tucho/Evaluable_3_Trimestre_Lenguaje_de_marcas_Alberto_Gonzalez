import {} from "react";
import "./Card.css";

function Card({logo, titulo, descripcion}) {
    const logoSrc = `../../public/${logo}`

    return (
        <div id="tarjeta">
            <img id="logo" src={logoSrc} alt="No se ve" />
            <div id="informacion">
                <h1>{titulo}</h1>
                <p id="descripcion">{descripcion}</p>
            </div>
            <button>Seleccionar</button>
        </div>        
    )
}


export default Card;