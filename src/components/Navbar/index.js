import React, { useState } from 'react';
import { Outlet, Link } from "react-router-dom";
import "./index.css";
import ce from '../../img/icone_ce.png';
import co from '../../img/icone_co.png';
import ee from '../../img/icone_ee.png';
import eo from '../../img/icone_eo.png';
import entr from '../../img/icone_entrainement.png';
import login from '../../img/icone_login.png';
import logo from '../../img/logo_ubora.png';
import {Navigate} from 'react-router-dom';


export default function Navbar() {

    const [show, setShow] = useState('');
    const token = localStorage.getItem("token");

    function showMenu(){
        if(show==="show"){setShow('')}
        else{setShow('show')}
    }

    function logout(){
        localStorage.removeItem("token");
        alert("Déconnexion réussie");
        <Navigate to="/" replace/>;
    }

    return(
        <>
            <div id="main-menu">
                <Link to="/"><img className='logo' src={logo}/></Link>
                <nav>
                    <ul>
                        <li><Link to="/entrainement/ce"> Compréhension écrite</Link></li>

                        <li><Link to="/entrainement/co"> Compréhension orale</Link>
                            {/* <ul className='sous'>
                                <li><a href='#'>Cours</a></li>
                                <li><a href='#'>Anciens sujets</a></li>
                                <li><a href='#'>Tests</a></li>
                            </ul> */}
                        </li>
                        
                        <li><Link to="/cours/ee"> Expression écrite</Link></li>

                        <li><Link to="/cours/eo"> Expression orale</Link></li>

                        <li><Link to="/entrainement"> Entraînements</Link></li>

                        {/* <li><a href="#">FORMATIONS</a></li> */}

                        <li><Link to="/pack">Packs</Link></li>

                        {/* <li><a href="#">SIMULATIONS</a></li> */}
                        {/* <li><a href="#">RÉSEAUX SOCIAUX</a></li> */}
                        
                    </ul>
                </nav>
                <div className='btn-connexion'><img src={login} alt="Connexion"/> 
                    <Link className='link-connexion' to="/connexion">CONNEXION</Link>
                </div>
                <div id="hamburger-menu" onClick={showMenu}>☰</div>
            </div>

         
        <div id="nav-menu" className={show}>
        <span id="close-menu" onClick={showMenu}>&times;</span>

            <ul>
                <li><Link to="/" onClick={showMenu}>Accueil</Link></li>

                {/* <li><a href="#">Formations</a></li> */}
                <li><Link to="/pack" onClick={showMenu}>Pack Ubora</Link></li>

                {/* <li><a href="#">Simulations</a></li> */}
                <li><Link to="/entrainement/co" onClick={showMenu}> Compréhension orale</Link></li>

                <li><Link to="/entrainement/ce" onClick={showMenu}> Compréhension écrite</Link></li>

                <li><Link to="/cours/ee"> Expression écrite</Link></li>

                <li><Link to="/cours/eo"> Expression orale</Link></li>

                <li><Link to="/entrainement"> Entraînements</Link></li>

                <li><Link to="/connexion"><img src={login} alt="Connexion"/> Connexion</Link></li>

                <li><Link to="/" onClick={()=>logout}> Déconnexion</Link></li>
                {/* <li><a href="#">Réseaux Sociaux</a></li> */}
            
            
            </ul>
        </div>
        <Outlet/>
        </>

    );

}