import React,{useEffect, useState} from 'react';
import './index.css';
import { useNavigate, useLocation } from 'react-router-dom';

// let timeLeft = 60 * 60;
// let minutes = Math.floor(timeLeft / 60);
// let seconds = timeLeft % 60;




export default function Timer({initialMinutes, initialSeconds, onComplete}) {

    const [minutes, setMinutes] = useState(initialMinutes);
    const [seconds, setSeconds] = useState(initialSeconds);
    

    

    useEffect(
        function () {
          let myInterval = setInterval(function () {
            // if (timeLeft > 0) {
            //     timeLeft=timeLeft-0.2;
            //     minutes = Math.floor(timeLeft / 60);
            //     seconds = Math.round(timeLeft % 60);
            //     setmin(minutes)
            //     setsec(seconds)
            // }
            // //else {clearInterval(id)}

            if(seconds > 0){
              setSeconds(seconds - 1);
            }
            if(seconds === 0){
              if(minutes === 0){
                clearInterval(myInterval);
                if(onComplete) onComplete();
              } else {
                setMinutes(minutes - 1);
                setSeconds(59);
              }
            }


          }, 1000);

          return() => clearInterval(myInterval);
        });

      
    return(
        <div className="timer">
                <p>Temps restant : <span>{minutes < 10 && "0"}{minutes}:{seconds < 10 && "0"}{seconds}</span></p>
        </div>
    );
}

