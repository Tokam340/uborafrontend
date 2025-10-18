import React from "react";
import './index.css';
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";

export default function Abonnement(){
    return(
        <>
            <Navbar/>

            <section className="banner-container">
                <div className="banner-content">
                    <h1 className="banner-title">Choisissez votre pack Ubora</h1>
                    <p className="banner-subtitle">Profitez des meilleurs packs concus pour vous garantir des niveaux C1/C2 en toute assurance.</p>
                </div>
            </section>

            <div className="pricing-intro">
                <h3>Packs Ubora pour des C1/C2 garantis</h3>
                <p>
                    <span>Choisissez le pack</span> qui correspond à vos besoins et 
                    <span>obtenez des C1/C2</span> au TCF Canada avec des ressources et un accompagnement de qualité !
                </p>
                <hr/>
            </div>

            <div className="rectangles-container">
                <div className="group-row">
                    <div className="pricing-card">
                        <div className="card-header">
                            <h2>U-Essentiel</h2>
                            <p>19.99 USD (12 000 FCFA)</p>
                            <p>Accès : 15 jours</p>
                        </div>
                        <div className="card-body">
                            <div className="feature-box">10 sujets CE type examen avec corrections commentées.</div>
                            <div className="feature-box">10 sujets CO type examen avec corrections commentées.</div>
                            <div className="feature-box">10 sujets d’expression écrite avec <span>corrections automatiques</span>.</div>
                            <div className="feature-box">3 séances d’expression orale en visioconférence.</div>
                            <div className="feature-box">Groupe WhatsApp : Accès exclusif à un formateur.</div>
                            <div className="feature-box">Tableau de bord : Suivez vos progrès en un clic.</div>
                            <div className="feature-box">Maitrise des méthodologies d'expression écrite et orale.</div>
                            <div className="feature-box">Compétences approfondies en Compréhension écrite et orale.</div>
                            <div className="feature-box">Objectif C1/C2 : Succès garanti.</div>
                        </div>
                        <a href="abonnementpack1.php" className="subscribe-button">S'abonner</a>
                    </div>
                    
                    <div className="pricing-card">
                        <div className="card-header">
                            <h2>U-Standard</h2>
                            <p>35.99 USD (21 600 FCFA)</p>
                            <p>Accès : 30 jours</p>
                        </div>
                        <div className="card-body">
                            <div className="feature-box">20 sujets CE type examen avec corrections commentées.</div>
                            <div className="feature-box">20 sujets CO type examen avec corrections commentées.</div>
                            <div className="feature-box">20 sujets d’expression écrite avec <span>corrections automatiques</span>.</div>
                            <div className="feature-box">6 séances d’expression orale en visioconférence.</div>
                            <div className="feature-box">Groupe WhatsApp : Accès exclusif à un formateur.</div>
                            <div className="feature-box">Tableau de bord : Suivez vos progrès en un clic.</div>
                            <div className="feature-box">Maitrise des méthodologies d'expression écrite et orale.</div>
                            <div className="feature-box">Compétences approfondies en Compréhension écrite et orale.</div>
                            <div className="feature-box">Objectif C1/C2 : Succès garanti.</div>
                        </div>
                        <a href="abonnementpack2.php" className="subscribe-button">S'abonner</a>
                    </div>
                    
                    <div className="pricing-card">
                        <div className="card-header">
                            <h2>U-Premium</h2>
                            <p>59.99 USD (36 000 FCFA)</p>
                            <p>Accès : 45 jours</p>
                        </div>
                        <div className="card-body">
                            <div className="feature-box">30 sujets CE type examen avec corrections commentées.</div>
                            <div className="feature-box">30 sujets CO type examen avec corrections commentées.</div>
                            <div className="feature-box">30 sujets d’expression écrite avec <span>corrections automatiques</span>.</div>
                            <div className="feature-box">8 séances d’expression orale en visioconférence.</div>
                            <div className="feature-box">Groupe WhatsApp : Accès exclusif à un formateur.</div>
                            <div className="feature-box">Tableau de bord : Suivez vos progrès en un clic.</div>
                            <div className="feature-box">Maitrise des méthodologies d'expression écrite et orale.</div>
                            <div className="feature-box">Compétences approfondies en Compréhension écrite et orale.</div>
                            <div className="feature-box">Objectif C1/C2 : Succès garanti.</div>
                        </div>
                        <a href="abonnementpack3.php" className="subscribe-button">S'abonner</a>
                    </div>

                    <div className="pricing-card">
                        <div className="card-header">
                            <h2>U-Platinium</h2>
                            <p>95.99 USD (57 600 FCFA)</p>
                            <p>Accès : 60 jours</p>
                        </div>
                        <div className="card-body">
                            <div className="feature-box">39 sujets CE type examen avec corrections commentées.</div>
                            <div className="feature-box">39 sujets CO type examen avec corrections commentées.</div>
                            <div className="feature-box">39 sujets d’expression écrite avec <span>corrections automatiques</span>.</div>
                            <div className="feature-box">12 séances d’expression orale en visioconférence.</div>
                            <div className="feature-box">Groupe WhatsApp : Accès exclusif à un formateur.</div>
                            <div className="feature-box">Tableau de bord : Suivez vos progrès en un clic.</div>
                            <div className="feature-box">Maitrise des méthodologies d'expression écrite et orale.</div>
                            <div className="feature-box">Compétences approfondies en Compréhension écrite et orale.</div>
                            <div className="feature-box">Objectif C2 : Succès garanti.</div>
                        </div>
                        <a href="abonnementpack4.php" className="subscribe-button">S'abonner</a>
                    </div>
                </div>
            </div>

            <div className="pricing-intro">
                <hr/>
                <h3>Commencez gratuitement</h3>
            
            </div>

            <div class="training-options-container">
                <Link to="/entrainement" className="training-option">Tests gratuits</Link>
                {/* <a href="" className="training-option">Voir les anciens sujets</a> */}
            </div>


            <Footer/>
        </>
    );
}