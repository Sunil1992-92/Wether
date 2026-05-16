//NOTE:=> Data send to parrent to chield bu using Custom Event(i.e- "onCheildCliick" is custom Event )

import { useState } from "react";

export function Chield_Component({onCheildCliick}){

function handleButtonClick(){
    onCheildCliick({title:'Hello I am Chield component', cities:['Delhi','Hyd']});
}

    return(
        <div className="container-fluid bg-primary text-white p-4">
            <h4>Cheild Component</h4>
            <button onClick={handleButtonClick} className="btn btn-danger">Send</button>
        </div>

    )
}

export function Context_Demo_P_C(){

    const[msg,setMsg]=useState('Wating for data from cheild');

    function handleCheildClick(e){
        setMsg(e.title);
        console.log(e.cities);
    
    }
    return(
        <div className="container-fluid bg-dark text-white p-4">
            <h2>Parrent Component:= {msg}</h2>
            <Chield_Component onCheildCliick={handleCheildClick}/>
        </div>
    )
}




