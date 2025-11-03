"use client"
import { useState } from "react";
import { questions } from "./qustions";

const answers:number[] = [];

export default function Quize(){

    const [isAnswer,setIsAnswer] = useState(false);
    const [yourAnswer,setYourAnswer] = useState('');
    const [numberQuestion,setNumberQuestion] = useState(0);
    const [score,setScore] = useState(0);

    function optionStyleHandeler(option:string){
       const basicStyle = "text-md rounded-md m-3 p-3 "; 

       if(isAnswer){
            if(yourAnswer==questions[numberQuestion].answer){
                if(questions[numberQuestion].answer==option){
                    return basicStyle + "bg-green-300";
                } else{
                    return basicStyle + "bg-gray-300";
                }  
            }else{
                if(option==yourAnswer){
                    return basicStyle + "bg-red-300";

                }else if(option==questions[numberQuestion].answer){
                    return basicStyle + "bg-green-300";
                }else{
                    return basicStyle + "bg-gray-300";
                }
            }

       }
       return basicStyle + "bg-gray-300 duration-200 hover:cursor-pointer hover:scale-105";
    }

    function answerHandler(option:string){
        if(!isAnswer){
            setIsAnswer(true);
            setYourAnswer(option);
            if(option==questions[numberQuestion].answer){
                answers[numberQuestion] = 1;
            }else{
                answers[numberQuestion] = 0;
            }

            let newScore = 0;

            for(let i=0;i<=numberQuestion;i++){
                if(answers[i]==1){
                    newScore = newScore + 1;
                }
            }

            setScore(newScore);
        }
    }

    function resetQuestion(){
        setIsAnswer(false);
        setYourAnswer("");
    }

    function nextQuestion(){
        setIsAnswer(false);
        setYourAnswer("");
        if(numberQuestion<questions.length-1){
            setNumberQuestion(numberQuestion+1);  
        }
    }

    function previuseQuestion(){
        setIsAnswer(false);
        setYourAnswer("");
        if(numberQuestion>0){
            setNumberQuestion(numberQuestion-1);  
        }
    }

    return(
        <div className="bg-gray-100 p-4 shadow-md rounded-md w-[500px] flex flex-col justify-center items-center">

                <div className="flex items-center justify-between w-full px-5 text-md ">
                    <span className="">Score: <span className="font-bold text-lg text-blue-500">{score}</span></span>
                    <span className="">Question: <span className="font-bold text-lg text-blue-500">{numberQuestion+1}</span></span>
                </div>

                <h3 dir="rtl" className="mt-4 text-xl text-right">{questions[numberQuestion].question}</h3>
               

            <ul className="w-full mt-2 text-center">
                {questions[numberQuestion].options.map((option,i)=>{
                    return <li key={i} onClick={()=>{answerHandler(option)}} className={optionStyleHandeler(option)}>{option}</li>
                })}
            </ul>

            <div className="mt-5 w-full flex justify-center gap-4">
                {numberQuestion>0 && <button onClick={previuseQuestion} className="bg-red-400 hover:cursor-pointer shadow-lg p-2 bg-gray-400 rounded-md">Previuse</button>}
                {isAnswer && <button onClick={resetQuestion} className="hover:cursor-pointer shadow-lg p-2 bg-gray-400 rounded-md">Reset</button>}
                {numberQuestion<questions.length-1 && <button onClick={nextQuestion} className="bg-green-400 hover:cursor-pointer shadow-lg p-2 bg-gray-400 rounded-md">Next</button>}
            </div>

        </div>
    )
}