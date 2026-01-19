
import './Quiz.css'
import {data} from '../assets/data.js'
import { useState ,useRef} from 'react'

export const Quiz = () => {
    let [id,setId] = useState(0);
    let [question,setQuestion] = useState(data[id]);
    let [lock,setLock] = useState(false);
    let [score,setScore] = useState(0);
    let [result,setResult] = useState(false)

    
    let Option1 = useRef(null);
    let Option2 = useRef(null);
    let Option3 = useRef(null);
    let Option4 = useRef(null);

    let option_array = [Option1,Option2,Option3 ,Option4];

    const checkAns = (e,answer) => {
        if(lock === false){
                if(question.answer ===  answer){
                    e.target.classList.add("correct");
                    setLock(true);
                    setScore(prev => prev+1)
                }
                else{
                    e.target.classList.add("wrong");
                    setLock(true);
                    option_array[question.answer-1].current.classList.add("correct");
                }
        }

        
    }

    const next = () => {
        if(lock === true){
            if(id === data.length - 1){
                setResult(true);
                return 0;
            }
            setId(++id)
            setQuestion(data[id])
            setLock(false);
            option_array.map((option) => {
                option.current.classList.remove("wrong");
                option.current.classList.remove("correct");
                return null;
            })
        }
    }


    const reset = () =>{
        setId(0);
        setQuestion(data[0]);
        setScore(0);
        setLock(false);
        setResult(false);
    }

  return (
    <div className='container'>
         <h1>Quiz App</h1>
         <hr />
         {result ? <></> :<>
         <h2>{id+1}. {question.question}</h2>
         <ul>
            <li ref = {Option1} onClick={(e) => {checkAns(e,1)}}>{question.option1}</li>
            <li ref = {Option2} onClick={(e) => {checkAns(e,2)}}>{question.option2}</li>
            <li ref = {Option3} onClick={(e) => {checkAns(e,3)}}>{question.option3}</li>
            <li ref = {Option4} onClick={(e) => {checkAns(e,4)}}>{question.option4}</li>
        </ul>
        <button onClick={next}> Next</button>
        <div className="index">{id+1} of {data.length} questions</div>
        </>} 
        {result ? <>
        <h2>You Score {score} out of {data.length}</h2>
        <button onClick={reset}>Reset</button>
        </> : <></>}
        
    </div>
  )
}

