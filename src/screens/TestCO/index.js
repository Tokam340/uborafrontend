import React, { useRef, useState, useEffect } from 'react';
import './index.css';
import Quest from '../../constants/dataCo.js';
import {numTestCo} from '../EntrainementCO/index.js'
import Button, { LinkBtn, BlurBtn } from '../../components/Button/index.js';
import Circle from '../../components/Circle/index.js';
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
                        <LinkBtn option={sub} text="Soumettre" />
                    </>
                )
            }
            else{
                return(
                    <>
                        <Button option={prev} text="Précédent" />
                        <LinkBtn text="Soumettre" />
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



function displayQuestion(quest, next, aud){

    if(quest.audio){
        return(
            <audio
                ref={aud}
                src={quest.audio}
                onEnded={next}
                controls
                className='audio'
            />
        )
    }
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

export default function TestCO() {

    let [index, setIndex] = useState (0);
    const [optionColor, setOptionColor] = useState('');

    const [indexActuel, setIndexActuel] = useState(0);
    const [enLecture, setEnLecture] = useState(false);
    const audioRef = useRef(null);

    let [answer, setAnswer] = useState(tabAnswer);

    const [isModalOpen, setIsModalOpen] = useState(true);
    

    let questions = Quest[numTestCo()].quest;
    const question = questions[index];

    let option1 = useRef(null);
    let option2 = useRef(null);
    let option3 = useRef(null);
    let option4 = useRef(null);

    let option_array = [option1,option2,option3,option4]


    // useEffect(() => {
    //     const navEntries = performance.getEntriesByType("navigation");
    //     const isRefresh = navEntries.length > 0 && navEntries[0].type == "navigation";
    //     console.log(navEntries[0].type)
    //     if(isRefresh && location.pathname === "/entrainement/co/test")
    //     {
    //         navigate("/entrainement/co");
    //     }
    // }, [navigate, location]);

    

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
        const prochainIndex = (indexActuel + 1) % question.length;
        setIndexActuel(prochainIndex);
        setTimeout(() => audioRef.current.play(), 100);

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

        const precedentIndex = (indexActuel - 1 + question.length) % question.length;
        setIndexActuel(precedentIndex);
        setTimeout(() => audioRef.current.play(), 100);
    }

   

    return(
        <>
            <Modal isOpen={isModalOpen} onClose={()=> setIsModalOpen(false)}>
                <h2 style={{textAlign:'center'}}>{Quest[numTestCo()].title}</h2>
                <h3>39 questions<br/>Durée : 1h 0min</h3>
                <p>Lisez attentivement le texte et répondez aux questions suivantes.</p>
                <button style={{fontSize: '20px'}} onClick={()=>setIsModalOpen(false)}>Commencer</button>
            </Modal>

            <div className='testce-container'>
                <div className="top-container">
                        <h2>Compréhension orale - {Quest[numTestCo()].title}</h2>
                </div>


                <div id="question-navigation">
                    {questions.map((ind, j) =>(
                        <Circle circleInd={index} keyInd={j} setAns={answer}/>
                    ))}
                </div>

                
                <div className="question-container">

                    { question.image ? <img className='question-img' src={question.image}/> : ""}
                
                    {displayQuestion(question, nextQuestion, audioRef)}
                    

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