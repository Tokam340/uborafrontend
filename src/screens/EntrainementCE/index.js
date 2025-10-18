import React, {useState} from "react";
import './index.css';
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import {Link, Outlet } from "react-router-dom";
import quest from "../../constants/dataCe";
import Serie from "../../components/Serie";
import ProtectedRoute from "../../components/ProtectedRoute";
import {useNavigate} from 'react-router-dom';

let num;

export default function EntrainementCE(){

    const token = localStorage.getItem("token");
    const expiresAt = localStorage.getItem("expiresAt");
    const navigate = useNavigate();

    function returnBtn(ind, i){
        if(Date.now() > parseInt(expiresAt)){
            localStorage.removeItem("token");
            localStorage.removeItem("expiresAt");
        }
        if(token || i<2){
            return (<Link onClick={()=>num=i} to="test" key={ind}><button className="round-tests">Commencer</button></Link>)
        }
        else{
            return(<Link to="" key={ind}><button className="blur-test">Premium</button></Link>)
        }
    }

    
    return(
        <>
            <Navbar/>
            <section className="entrainement-banner-container">
                <div className="banner-content">
                    <h1 className="banner-title">Compréhension Ecrite</h1>
                </div>
            </section>


            <div className="rectangles">
                
                {quest.map((ind, i) =>(
                    
                    <div className="seriece">
                        <Serie title={ind.title} time='1h' type="Compréhension Ecrite" />
                        
                        {returnBtn(ind, i)}
                           
                    </div>
                ))}

            </div>

            <Footer/>
        </>
    );
}

export function numTest(){
    return num;
}