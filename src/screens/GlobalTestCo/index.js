import React from "react";
import Timer from "../../components/Timer";
import { useNavigate } from 'react-router-dom';
import TestCO from "../TestCO";




const initialMin = 60;
const initialSec = 0;






export default function GlobalTestCo (){

    const navigate = useNavigate();

    const onComplete = () => {
        alert('Temps écoulé !');
        navigate("/entrainement/co/resultat");
    }

    return(
        <>
            <Timer
                key={1}
                initialMinutes={initialMin}
                initialSeconds={initialSec}
                onComplete={onComplete}
            />
            <TestCO />
        </>
    )
}