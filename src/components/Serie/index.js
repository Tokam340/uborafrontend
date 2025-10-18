import React from "react";
import './index.css';


export default function Serie({title, time, type}){
    return(
        <div className="serie-content">
            <h2>{title}</h2>
            <h4>39 questions</h4>
            <p>Durée : {time}</p>
            <p>{type}</p>
        </div>
    );
}