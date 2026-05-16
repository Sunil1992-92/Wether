import { useRef, useState } from "react"

export function Timer_event(){

    const[msg,setMsg]=useState('');
        let thread = useRef(null);
    
    function Msg1(){
        //setMsg('Hello !'); 
        setMsg('10% Volume Increased');
    }

    function Msg2(){
        //setMsg('How are U');
        setMsg('50% Volume Increased');
    }

    function Msg3(){
       // setMsg('Welcome To React !');
       setMsg('100% Volume Increased')
    }

    
function ShowHandleClick(){
    // Msg1();
    // Msg2();
    // Msg3();

    setTimeout(Msg1,3000);
    thread.current= setTimeout(Msg2,6000);
    setTimeout(Msg3,10000);

   
}
 function HandlMuteClick(){
        clearTimeout(thread.current);
    }

    return(
        <div className="container-fluid text-center">
            <button className="mt-4 btn btn-primary bi bi-volume-up" onClick={ShowHandleClick}></button>
            <button onClick={HandlMuteClick} className="mt-4 mx-2 btn btn-danger bi bi-volume-mute">50%</button>
            <p className="mt-4">{msg}</p>
         </div>
    )
}