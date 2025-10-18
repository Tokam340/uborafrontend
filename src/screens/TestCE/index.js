import React, { useRef, useState } from 'react';
import './index.css';
import Timer from '../../components/Timer';
import Quest from '../../constants/dataCe.js';
import Question from '../../components/Question';
import {numTest} from '../EntrainementCE/index.js';
import Button, { BlurBtn, LinkBtn, LinkCeBlurBtn, LinkCeBtn } from '../../components/Button/index.js';
import Circle from '../../components/Circle/index.js';

import embleme from '../../img/embleme_ubora.png';
import Modal from '../../components/StartSerieModal/index.js';


function displayBtn(ind, ques, next, prev, sub, tab){
    if(ind === 0){
        if(tab[ind] !== undefined){
            return(<Button option={next} text="Suivant" />)
        }
        else{
            return(
                <BlurBtn />
            )
        }
    }
    if(ind === ques.length - 1){
        if(tab[ind] !== undefined){
            return(
                <>
                    <Button option={prev} text="Précédent" />
                    <LinkCeBtn option={sub} text="Soumettre" />
                </>
            )
        }
        else{
            return(
                <>
                    <Button option={prev} text="Précédent" />
                    <LinkCeBlurBtn text="Soumettre" />
                </>
            )
        }
    }
    else{
        if(tab[ind] !== undefined){
            return(
                <>
                    <Button option={prev} text="Précédent" />
                    <Button option={next} text="Suivant" />
                </>
            )
        }
        else{
            return(
                <>
                    <Button option={prev} text="Précédent" />
                    <BlurBtn />
                </>
            )
        }
    }
}

function displayColor(ind, quest, set, tab, tabP, i){
    set(quest.options[ind]);
    if(tab[i] === ""){
        tab.push(ind);
    }
    else{
        tab[i] = ind;
    }

    if(tab[i] === quest.correctAnswer){
        if(tabP[i] === "") tabP.push(quest.numPoint);
        else tabP[i] = quest.numPoint
    }
    else{
        if(tabP[i] === "") tabP.push(0);
        else tabP[i] = 0
    }  
}



function displayQuestion(quest){
    let tab = quest.text.split('/')
    return (
        <div className="questionText">
            <div>
                <span className='t_top'>{tab[0]}</span><br/>
                <span>{tab[1]}</span><br/>
                <span className='t_top'>{tab[2]}</span><br/>
                <span>{tab[3]}</span><br/>
                <div className='website'>
                    <span></span>
                    <span>www.uboratcf.com</span>
                </div>
                
            </div>
        </div>
    )
}

let tabOption = [];
let tabPoint = [];

export function submit () {
    const sum = tabPoint.reduce((ac,cv)=>{return ac+cv;}, 0);
    return sum;
}

export function tabP(){
    return tabPoint;
}

export function tabO(){
    return tabOption;
}

let tabAnswer  = [];


export default function TestCE() {

    let [index, setIndex] = useState (0);
    const [optionColor, setOptionColor] = useState('');

    const [isModalOpen, setIsModalOpen] = useState(true);
    
    let [answer, setAnswer] = useState(tabAnswer);

    
    

    let questions = Quest[numTest()].quest;
    const question = questions[index];

    let option1 = useRef(null);
    let option2 = useRef(null);
    let option3 = useRef(null);
    let option4 = useRef(null);

    let option_array = [option1,option2,option3,option4]

    

    const nextQuestion = () => {

        tabAnswer.push(index);
        setAnswer(tabAnswer);
        if (index < questions.length - 1) {
            setIndex(++index);
            option_array.map((option, i)=>{
                if(tabOption[index] === i){
                    option.current.classList.add('option-text-click');
                }
                else{
                    option.current.classList.remove('option-text-click');
                }
            })
        }
    }

    function prevQuestion() {
        if (index > 0) {
            setIndex(--index);
            option_array.map((option, i)=>{
                if(tabOption[index] === i){
                    option.current.classList.add('option-text-click');
                }
                else{
                    option.current.classList.remove('option-text-click');
                }
            })
        }
    }



    return(
        <>

            <Modal isOpen={isModalOpen} onClose={()=> setIsModalOpen(false)}>
                <h2 style={{textAlign:'center'}}>{Quest[numTest()].title}</h2>
                <h3>39 questions<br/>Durée : 1h 0min</h3>
                <p>Lisez attentivement le texte et répondez aux questions suivantes.</p>
                <button style={{fontSize: '20px'}} onClick={()=>setIsModalOpen(false)}>Commencer</button>
            </Modal>


            <div className='testce-container'>
                <div className="top-container">
                    <h2>Compréhension écrite - {Quest[numTest()].title}</h2>
                </div>


                <div id="question-navigation">
                    {questions.map((ind, j) =>(
                         //set={()=>setIndex(j)}
                        <Circle circleInd={index} keyInd={j} setAns={answer}/>
                    ))}
                </div>

                
                <div className="question-container">
                
                    {displayQuestion(question)}

                    <div className="question-num-container">
                        <p className="question-num">{question.numQuestion}</p>
                        <p className="question-num"> {question.numPoint} points</p>
                    </div>
                    <p className="question">{question.question}</p>
                </div>

                <div className="opt">
                    <div className="option">
                    {
                        question.options.map((ind, i) =>(
                        <div className={`option-text ${optionColor === ind ? 'option-text-click': ''}`} 
                            key={i}
                            ref={option_array[i]}
                            onClick={()=>displayColor(i, question, setOptionColor, tabOption, tabPoint, index)}>
                            <p className='num'>{ind}</p>
                            <p>{question.optionText[i]}</p>
                            <p></p>
                        </div>
                        ))
                    }
                    </div>
                
                </div>

    
                <div id="navigation-buttons">
                    {displayBtn(index, questions, nextQuestion, prevQuestion, submit, tabOption)}
                </div>
                

                <div id="submit-container">
                    {/* <button id="submitBtn" className="submit-btn" style="display:none;">Soumettre</button> */}
                </div>
            </div>
        </>
    );
}