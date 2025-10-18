import React, {useContext} from 'react';
import { ConstantesContext } from '../../constants/ConstantesContext';
import './index.css';
import {Link} from 'react-router-dom'
import {submit} from '../TestCE/index'

let level='';

function showLevel(){
    if(submit() >= 600 && submit() <= 699) level='C2';
    else if(submit() >= 500 && submit() <= 599) level='C1';
    else if(submit() >= 400 && submit() <= 499) level='B2';
    else if(submit() >= 300 && submit() <= 399) level='B1';
    else if(submit() >= 200 && submit() <= 299) level='A2';
    else if(submit() >= 100 && submit() <= 199) level='A1';
    
    return level;
}


export default function ResultatCE() {

    //const {constante1, constante2, constante3} = useContext(ConstantesContext)

    showLevel()



    return(
        <>
            <div className="contain">
                <h1 className='resultat-title'>Votre score en compréhension ecrite</h1>
                {/* <p className="text">2 tâches sur 3 ont respecté la limite de mots</p> */}
                {/* <p className="text">Temps écoulé : {time()}</p> */}

                <p className="score">Votre score est de {submit()} sur 699 points<br/>
                    {submit() >= 100 && submit() <= 699 ? 'Vous avez atteint le niveau '+level:'Votre niveau est insuffisant'}
                </p>

                <div className="bottom">
                    <Link className='link-result'  to='/entrainement/ce'><button className='result-btn' id="">Refaire le test</button></Link>
                    <Link className='link-result' to='/entrainement/ce/reponseCe'><button className="result-btn result" id="">Voir les réponses</button></Link>
                </div>
                
            </div>
        </>
    );
}

{/* <h2 className="tdc">Tableau de correspondance au TCF Canada</h2> */}

                {/* <div className="score-table-container">
                    <table className="score-table">
                        <thead>
                            <tr>
                                <th>NCLC</th>
                                <th>Compréhension orale</th>
                                <th>Compréhension écrite</th>
                                <th>Expression orale</th>
                                <th>Expression écrite</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>10 et plus</td>
                                <td>549 à 699<br/>(C1-C2)</td>
                                <td>549 à 699<br/>(C1-C2)</td>
                                <td>16 à 20<br/>(C1-C2)</td>
                                <td>16 à 20<br/>(C1-C2)</td>
                            </tr>
                            <tr>
                                <td>9</td>
                                <td>523 à 548<br/>(C1)</td>
                                <td>524 à 548<br/>(C1)</td>
                                <td>14-15<br/>(C1)</td>
                                <td>14-15<br/>(C1)</td>
                            </tr>
                            <tr>
                                <td>8</td>
                                <td>503 à 522<br/>(C1)</td>
                                <td>499 à 523<br/>(B2-C1)</td>
                                <td>12-13<br/>(B2)</td>
                                <td>12-13<br/>(B2)</td>
                            </tr>
                            <tr>
                                <td>7</td>
                                <td>458 à 502<br/>(B2-C1)</td>
                                <td>453 à 498<br/>(B2)</td>
                                <td>10-11<br/>(B2)</td>
                                <td>10-11<br/>(B2)</td>
                            </tr>
                            <tr>
                                <td>6</td>
                                <td>398 à 457<br/>(B1-B2)</td>
                                <td>406 à 452<br/>(B2)</td>
                                <td>7-8-9<br/>(B1)</td>
                                <td>7-8-9<br/>(B1)</td>
                            </tr>
                            <tr>
                                <td>5</td>
                                <td>369 à 397<br/>(B1)</td>
                                <td>375 à 405<br/>(B1-B2)</td>
                                <td>6<br/>(B1)</td>
                                <td>6<br/>(B1)</td>
                            </tr>
                            <tr>
                                <td>4</td>
                                <td>331 à 368<br/>(B1)</td>
                                <td>342 à 374<br/>(B1)</td>
                                <td>4-5<br/>(A2)</td>
                                <td>4-5<br/>(A2)</td>
                            </tr>
                        </tbody>
                    </table>
                </div> */}