import React from 'react';
import './index.css';
import { Outlet, Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faWhatsapp } from '@fortawesome/free-brands-svg-icons';

import full_logo_blanc from "../../img/full_logo_blanc.png"


export default function Home() {
    return(
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-column">
                    <img className='footer-logo' src={full_logo_blanc} />

                    <div>
                        <h3>Nos réséaux sociaux</h3>
                        <ul>
                            <div className='social-network'>
                                <Link className='social-icon' to="https://www.facebook.com/share/1ASDr1nk2i/?mibextid=wwXIfr">
                                    <FontAwesomeIcon icon={faFacebook} size='2x' />
                                </Link>
                                <Link className='social-icon' to="https://chat.whatsapp.com/Bt8C6FDxjYC14w9OnhYOR7">
                                    <FontAwesomeIcon icon={faWhatsapp} size='2x' />
                                </Link>
                            </div>

                            {/* <li><a href="#">YouTube</a></li>
                            <li><a href="#">TikTok</a></li> */}
                        </ul>
                    </div>
                </div>
            </div>
            
            <div className="footer-bottom">
                <p>&copy; 2024 Ubora - Tous droits réservés.</p>
            </div>
        </footer>
    );
}