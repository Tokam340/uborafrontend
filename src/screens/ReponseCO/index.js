import React, { useRef, useState } from 'react';
import './index.css';
import Quest from '../../constants/dataCo.js';
import { Link} from "react-router-dom";
import {numTestCo} from '../EntrainementCO/index.js'
import {tabP, tabO} from '../TestCO/index.js'
import {numTest} from '../EntrainementCO/index.js'






function displayQuestion(quest){
    if(quest.audio){
        return(
            <audio
                src={quest.audio}
                controls
                className='audio'
            />
        )
    }
}

let tab1 = tabP();
let tab2 = tabO();

function circleColor (i){
    let col = "";
    if(tab1[i]>0) col="";
    else col="selec";
    return col;
}

function optionColor(quest,ind){
    let color = "";
    if(tab2[ind] === quest[ind].correctAnswer) color="true";
    else color="false";
    return color;
}

function trueOptionColor(i, quest, ind){
    let color="";
    if(i===quest[ind].correctAnswer) color="true";
    else color="";
    return color;
}



export default function ReponseCO() {
    let questions = Quest[numTestCo()].quest;


    return(
        <>
            <div className='testce-container'>
                <div className="top-container">
                        <h2>Compréhension orale - {Quest[numTestCo()].title}</h2>
                </div>


                <div id="question-navigation">
                    {questions.map((ind, j) =>(
                        <div className={`circle ${circleColor(j)}`} key={j}>
                            <a href={`#${j}`}>{j+1}</a>
                        </div>
                    ))}
                </div>

                
                {
                    questions.map((opt, index)=>(
                        <>
                            <div id={`${questions[index].id}`} key={index} className="question-container">
                                { opt.image ? <img className='question-img' src={opt.image}/> : ""}
                                {displayQuestion(opt)}

                                <div className="question-num-container">
                                    <p className="question-num">Question{index+1}</p>
                                    <p className="question-num"> {opt.numPoint} points</p>
                                </div>
                                <p className="question">{opt.question}</p>

                            </div>

                            <div id="options">
                                <div className="option">
                                {
                                    opt.options.map((ind, i) =>(
                                    <div className={`option-text ${i===tab2[index] ? optionColor(questions,index):""} ${tab2[index]!==questions[index].correctAnswer ? trueOptionColor(i,questions,index) : ""}`}
                                        key={i}
                                    >
                                        <p>{ind}</p>
                                        <p>{opt.optionText[i]}</p>
                                        <p></p>
                                    </div>
                                    ))
                                }
                                </div>
                            
                            </div>
                        </>
                    ))
                }
                    <Link to='/entrainement/ce'><button className='btn-result'>Refaire le test</button></Link>

                

                <div id="submit-container">
                    {/* <button id="submitBtn" className="submit-btn" style="display:none;">Soumettre</button> */}
                </div>
            </div>
        </>
    );
}