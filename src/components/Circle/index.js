import React from "react";
import './index.css';


export default function Circle({circleInd, keyInd, setAns, set}){
    return(
        <div 
            // onClick={set}
            className={`circ  ${keyInd === circleInd ? "selected" : ""} ${setAns.includes(keyInd) ? "ans" : ""}`}
            key={keyInd}>{keyInd+1}
        </div>
    );
}