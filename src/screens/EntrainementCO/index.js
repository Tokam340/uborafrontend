import React from "react";
import './index.css';
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import {Link, Outlet } from "react-router-dom";
import quest from "../../constants/dataCo";
import Serie from "../../components/Serie";
import {useNavigate} from 'react-router-dom';

let numCo;
export default function EntrainementCO(){

    const token = localStorage.getItem("token");
    const expiresAt = localStorage.getItem("expiresAt");
    const navigate = useNavigate();

    function returnBtn(ind, i){
        if(Date.now() > parseInt(expiresAt)){
            localStorage.removeItem("token");
            localStorage.removeItem("expiresAt");
        }
        
        if(token || i<2){
            return (<Link onClick={()=>numCo=i} to="test" key={ind}><button className="round-tests">Commencer</button></Link>)
        }
        else{
            return(<Link onClick={()=>navigate("/connexion")} to="" key={ind}><button className="blur-test">Premium</button></Link>)
        }
    }

    return(
        <>

            <Navbar/>
            <section className="entrainement-banner-container">
                <div className="banner-content">
                    <h1 className="banner-title">Compréhension Orale</h1>
                </div>
            </section>


            <div className="rectangles">
                {quest.map((ind, i) =>(
                    <div className="serieco">
                        <Serie title={ind.title} time='35 min' type="Compréhension Orale" />
                        {returnBtn(ind, i)}
                    </div>
                ))}
            </div>
            <Footer/>
        </>
    );
}

export function numTestCo(){
    return numCo;
}