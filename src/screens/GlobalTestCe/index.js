import React from "react";
import TestCE from "../TestCE";
import Timer from "../../components/Timer";
import { useNavigate } from 'react-router-dom';




const initialMin = 60;
const initialSec = 0;



export default function GlobalTestCe (){

    const navigate = useNavigate();

    const onComplete = () => {
        alert('Temps écoulé !');
        navigate("/entrainement/ce/resultat");
    }

    return(
        <>
            <Timer
                key={1}
                initialMinutes={initialMin}
                initialSeconds={initialSec}
                onComplete={onComplete}
            />
            <TestCE />
        </>
    )
}