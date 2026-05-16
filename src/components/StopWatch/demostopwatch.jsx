import { useRef, useState } from "react";

export function StopWatch(){

const [time,setTime] = useState(0);

const thread = useRef(null);

function handleStart(){
    if(!thread.current){
        thread.current = setInterval(()=>{
            setTime(prev => prev + 10);
        },10);
    }
}

function handleStop(){
    clearInterval(thread.current);
    thread.current = null;
}

function handleReset(){
    clearInterval(thread.current);
    thread.current = null;
    setTime(0);
}

const hours = Math.floor(time / 3600000);
const minutes = Math.floor((time % 3600000) / 60000);
const seconds = Math.floor((time % 60000) / 1000);
const milliseconds = time % 1000;

return(
<div className="container text-center mt-5">

<h1>
{hours} : {minutes} : {seconds} : {milliseconds}
</h1>

<button className="btn btn-primary m-2" onClick={handleStart}>Start</button>
<button className="btn btn-warning m-2" onClick={handleStop}>Stop</button>
<button className="btn btn-danger m-2" onClick={handleReset}>Reset</button>

</div>
)

}