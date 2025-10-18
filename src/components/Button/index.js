import React from "react";
import './index.css';
import { Link} from "react-router-dom";
import { tabO } from "../../screens/TestCO";

let tab = tabO();


export default function Button({option, text}){
    return(
        <div onClick={option} className='test-btn'>
            {text}
        </div>
    );
}

const displayBtn = (opt, text) =>{
    if(tab.includes("")){
        return(
            <div onClick={opt} className='test-btn'>
                <Link className='link' to='/entrainement/co/resultat'>
                    {text}
                </Link>
            </div>
        )
    }
    else{
        return(
            <div onClick={()=>alert("Désolé vous n'avez pas répondu à toutes les questions")} className='test-btn'>
                {text}
            </div>
        )
    }
}

export function LinkBtn({option, text}){
    return(
        <>
            {displayBtn(option,text)}
        </>
    );
}

export function LinkCeBtn({option, text}){
    return(
        <div onClick={option} className='test-btn'>
            <Link className='link' to='/entrainement/ce/resultat'>
                {text}
            </Link>
        </div>
    );
}

export function LinkCeBlurBtn({text}){
    return(
        <div onClick={()=>alert("Désolé vous n'avez pas répondu à la question")} className='test-btn-none'>
            <Link className='link'>
                {text}
            </Link>
        </div>
    );
}


export function BlurBtn(){
    return(
        <div onClick={()=>alert("Vous n'avez pas répondu à la question")} className='test-btn-none'>Suivant</div>
    )
}