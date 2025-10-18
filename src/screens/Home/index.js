import React from 'react';
import { Outlet, Link } from "react-router-dom";
import './index.css';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import slideImg1 from "../../img/image_menu_1.jpg";
import slideImg2 from "../../img/image_menu_2.jpg";
import slideImg3 from "../../img/image_body_droit.jpg";
import slideImg4 from "../../img/image_body_droit3.jpg";
import slideImg5 from "../../img/image_body_droit4.jpg";
import logoText from "../../img/logo_ubora_blanc.png";


export default function Home() {
    return(
        <>
        <Navbar/>
        <header>
            <div className="slideshow-wrapper">
                <div className="slideshow-container">
                    {/* <div className="mySlides">
                        <img src={slideImg2} />
                    </div>
                    <a className="prev" onclick="plusSlides(-1)">&#10094;</a>
                    <a className="next" onclick="plusSlides(1)">&#10095;</a> */}
                </div>

        
                <div className="overlay-container">
                    <div className="overlay-content">
                        <img className='logo_text' src={logoText} />
                        <p>Votre Plateforme spécialisée dans la préparation au TCF Canada. 
                        Grâce à son outil IA, obtenez des corrections commentées instantanées de vos exercices en Expression écrite.</p>
                        <div className="button-container">
                            <Link to="entrainement" className="button">Commencez gratuitement</Link>
                            <Link to="/pack" className="button">Achetez votre pack</Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* <div className="news-ticker">
                <p>• EE combinaison Octobre 2024 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;• Expression orale Septembre 2024  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; • EE Combinaison septembre 2024 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;• Expression orale octobre 2024</p>
            </div> */}
        </header>

        <section>
        <h1 className="main-heading">Se préparer TCF CANADA</h1>
            <div className="content-container">
                {/* <div className="image-carousel-container">
                    <div className="carousel">
                        <img src={slideImg1} alt="Image 1" className="carousel-image active"/>
                        <img src={slideImg2} alt="Image 2" className="carousel-image"/>
                        <img src={slideImg3} alt="Image 3" className="carousel-image"/>
                        <img src={slideImg4} alt="Image 4" className="carousel-image"/>
                        <img src={slideImg5} alt="Image 5" className="carousel-image"/>
                    </div>
                    <button className="carousel-btn prev-btn">&#10094;</button>
                    <button className="carousel-btn next-btn">&#10095;</button>
                </div> */}
            
               
                <div className="training-options-container">
                    <Link to="entrainement/ce" className="training-option">Compréhension écrite</Link>
                    <Link to="entrainement/co" className="training-option">Compréhension orale</Link>
                    <Link to="/cours/ee" className="training-option">Expression écrite</Link>
                    <Link to="/cours/eo" className="training-option">Expression orale</Link>
                </div>
            </div>

            <div className="green-banner-top">
                <h2>Lisez et entraînez vous</h2>
            </div>

                <div className="pricing-intro">
                    <h3>Accédez à des outils complets pour exceller au TCF Canada</h3>
                    <p>Bénéficiez des <span>solutions flexibles</span> adaptées à tous les niveaux pour atteindre
                        <span> vos objectifs avec succès.</span>
                    </p>
                    <hr/>
                </div>
        </section>

        <section className="packs">
            <div className="containerr">
                <div className="pack-grid">
                    {/* <div className="pack">
                        <h4>Sujets récents</h4>
                        <p>Accédez aux sujets d'actualités et leur corrigé</p>
                        <p className="price">Gratuit</p>
                        <form action="/ubora/sujets-recents.php" method="POST">
                            <button type="submit" class="btn btn-primary">Cliquez ici</button>
                        </form>
                    </div> */}
                    <div className="pack">
                        <h4>S'entraîner</h4>
                        <p>Tests de compréhensions et sujets d'expressions</p>
                        <p className="price">Gratuit</p>
                        <Link to="entrainement" className="btn btn-primary">Cliquez ici</Link>
                    </div>
                    {/* <div className="pack">
                        <h4>Formations</h4>
                        <p>Optez pour un parcours complet de A à Z</p>
                        <p className="price">Payant</p>
                        <a href="formationvideo.html" className="btn">Commencez</a>
                    </div> */}
                    <div className="pack">
                        <h4>Pack Ubora</h4>
                        <p>Découvrez nos packs accessibles à tous</p>
                        <p className="price">Flexibles</p>
                        <Link to="pack" className="btn btn-primary">Consultez</Link>
                    </div>
                </div>
            </div>
        </section>

        {/* <div className="banner">
            <h2>Pourquoi choisir Ubora ?</h2>
        </div>
        <div className="container">
            <div className="left-side">
                <div className="white-rectangle-container">
                    <div className="white-rectangle">
                        <h3>
                            <img src="lien_vers_icone1.png" alt="Icone 1" className="icon"/> Préparation complète et ciblée
                        </h3>
                        <p>
                            Ubora vous offre une préparation exceptionnelle pour le TCF Canada et Québec couvrant toutes les quatre compétences.
                            <span className="dots">...</span>
                            <span className="more-text">Nous offrons une approche complète qui inclut des outils performants pour vous aider à réussir. Cela vous aide à améliorer vos résultats en temps réel. Cela vous aide à améliorer vos résultats en temps réel. Cela vous aide à améliorer vos résultats en temps réel. Cela vous aide à améliorer vos résultats en temps réel. Cela vous aide à améliorer vos résultats en temps réel. Cela vous aide à améliorer vos résultats en temps réel.</span>
                            <span className="toggle-more"> <a href="#" className="see-more">voir plus</a> </span>
                        </p>
                    </div>
                    <div className="white-rectangle">
                        <h3>
                            <img src="lien_vers_icone2.png" alt="Icone 2" className="icon"/> Assistance permanente et personnalisée
                        </h3>
                        <p>
                            Chez nous, vous n'êtes pas seul(e) ! Nos experts vous accompagnent tout au long de votre préparation.
                            <span className="dots">...</span>
                            <span className="more-text">Vous bénéficiez d'un support continu, personnalisé selon vos besoins et disponibilités.</span>
                            <span className="toggle-more"> <a href="#" className="see-more">voir plus</a> </span>
                        </p>
                    </div>
                    <div className="white-rectangle">
                        <h3>
                            <img src="lien_vers_icone3.png" alt="Icone 3" className="icon"/> Tarifs compétitifs et accessibles
                        </h3>
                        <p>
                            Chez Ubora, nous croyons que la qualité de la formation ne doit pas être un luxe.
                            <span className="dots">...</span>
                            <span className="more-text">Accédez à une préparation de qualité à partir de $19,99.</span>
                            <span className="toggle-more"> <a href="#" className="see-more">voir plus</a> </span>
                        </p>
                    </div>
                    <div className="white-rectangle">
                        <h3>
                            <img src="lien_vers_icone4.png" alt="Icone 4" className="icon"/> Outil IA intégré pour corrections en temps réel
                        </h3>
                        <p>
                            Profitez de notre outil d'intelligence artificielle intégré pour corriger instantanément vos exercices d'expression écrite.
                            <span className="dots">...</span>
                            <span className="more-text">Cela vous aide à améliorer vos résultats en temps réel. Cela vous aide à améliorer vos résultats en temps réel. Cela vous aide à améliorer vos résultats en temps réel. Cela vous aide à améliorer vos résultats en temps réel. Cela vous aide à améliorer vos résultats en temps réel. Cela vous aide à améliorer vos résultats en temps réel.</span>
                            <span className="toggle-more"> <a href="#" className="see-more">voir plus</a> </span>
                        </p>
                    </div>
                </div>
            </div>
            <div className="right-side">
                <div className="image-carousel">
                    <div className="carousel-images">
                        <img src={slideImg3} alt="Image 1" className="carousel-image"/>
                        <img src={slideImg4} alt="Image 2" className="carousel-image"/>
                        <img src={slideImg5} alt="Image 2" className="carousel-image"/>
                    </div>
                </div>
            </div>
        </div> */}

        <div className="banner2">
            <h2>Tarifs</h2>
        </div>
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
                    <a href="page_abonnement1.html" className="subscribe-button">S'abonner</a>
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
                    <a href="page_abonnement2.html" className="subscribe-button">S'abonner</a>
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
                    <a href="page_abonnement3.html" className="subscribe-button">S'abonner</a>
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
                    <a href="page_abonnement4.html" className="subscribe-button">S'abonner</a>
                </div>
            </div>
        </div>

        <div className="pricing-intro">
            <hr/>

            <h3>Commencez gratuitement</h3>
   
        </div>

        <div className="training-options-container">
            <Link to="entrainement" className="training-option">Tests gratuits</Link>
            {/* <a href="entrainementexpression.html" className="training-option">Voir les anciens sujets</a> */}
        </div>

        <div className="contact-container">
            <form id="contactForm" method="POST" action="contact.php">
                <h2>Contactez-nous</h2>

                <input type="text" id="name" name="name" placeholder="Nom et Prénom" required maxLength="50"/>

                <input type="email" id="email" name="email" placeholder="E-mail" required/>

                <input type="tel" id="phone" name="phone" placeholder="Téléphone" required pattern="[0-9]{10}"/>

                <textarea id="message" name="message" placeholder="Votre Message" required maxLength="200"></textarea>

                <button type="submit" className="submit-button">Envoyer</button>
            </form>
        </div>

        <Footer/>
        </>
    );

}