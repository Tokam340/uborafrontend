import React from "react";
import './index.css';
import { Link, Outlet } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";


export default function Entrainement () {
    return(
        <>
          <Navbar/>

            <section className="banner-container">
                <div className="banner-content">
                    <h1 className="banner-title">Entraînez vous gratuitement</h1>
                    <p className="banner-subtitle">Accédez à des tests de compréhensions écrite et orale,  et des sujets d'expression écrite avec corrections automatiques gratuitement concus pour vous garantir des niveaux C1/C2 en toute assurance.</p>
                </div>
            </section>


            {/* <div className="news-ticker">
                    <p>• EE combinaison Octobre 2024 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;• Expression orale Septembre 2024  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; • EE Combinaison septembre 2024 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;• Expression orale octobre 2024</p>
            </div> */}

            <div className="training-options-container">
                <Link to="/entrainement/ce" className="training-option">Compréhension écrite</Link>
                <Link to="/entrainement/co" className="training-option">Compréhension orale</Link>
                <Link to="/cours/ee" className="training-option">Expression écrite</Link>
                <Link to="/cours/eo" className="training-option">Expression orale</Link>
                <Link to="/pack" className="training-option">Achetez votre pack</Link>
            </div>
            <Footer/>
        </>
    );
}