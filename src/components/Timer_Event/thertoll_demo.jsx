import { useEffect, useRef, useState } from "react";

export function Demo_StopWatch(){
    
    
    var mms=0;
    var sec=0;
    var min=0
    const[houres,setHoures]=useState(0);
    const[minute,setMinutes]=useState(0);
    const[seconds,setSeconds]=useState(0);
    const[milisec,setMilisec]=useState(0);

    let thread=useRef(null);

    function Stop_Watch(){
        mms++;
        setMilisec(mms);
        if(mms===999){
            sec++;
            setSeconds(sec);
            setMilisec(0)
            if(sec===59){
                min++;
                setMinutes(minute);
                sec=0;
                if(min===59){
                    setHoures(houres+1)
                    min=0;
                }
            }
        }
    }
     function handleStartClick(){
            thread.current=setInterval(Stop_Watch,1);
        }

        function handleResetClick(){
            clearInterval(thread.current);
            setHoures(0);
            setMilisec(0);
            setMinutes(0);
            setSeconds(0);
        }


   


    return(
        <div className="container-fluid d-flex justify-content-center ">
            <div className="row mt-5 fs-3 fw-bold">
                <div className="col">
                    <span>{houres}</span>
                </div>
                <div className="col">
                    <span>:</span>
                </div>
                <div className="col">
                    <span>{minute}</span>
                </div>
                <div className="col">
                    <span>:</span>
                </div>
                    <div className="col">
                    <span>{seconds}</span>
                </div>
                <div className="col">
                    <span>:</span>
                </div>

                <div className="col">
                    <span>{milisec}</span>
                </div>
               <div className="my-2">
                    <button onClick={handleStartClick} className="btn btn-primary">Start</button>
                    <button className="btn btn-danger" onClick={handleResetClick}>Reset</button>
                </div>
            </div>
                
        </div>
    )
}