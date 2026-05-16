import { useState } from "react"

import './mouse_up.css'
export function Logo_Animation(){

const [animationObject,setAnimationObject]=useState({animationName:'Spin',animationDuretaion:'5s',
    animationIterationCount:'infinite', animationTimingFunction:'linear'});
    
    function handleMouseUp(){
        setAnimationObject({animationName:'Spin',
            animationDuration:'1s',
            animationIterationCount:'infinite'
            ,animationTimingFunction:'linear'
        })
    }    
    function handelMouseDown(){
        setAnimationObject({animationName:'Spin',
            animationDuration:'5s',
            animationIterationCount:'infinite',
            animationTimingFunction:'linear'
        })
    }


    return(
        <div className="container-fluid d-flex justify-content-center align-items-center" style={{height:'100vh'}}>
            <img src='reactlogo.png' width={200} height={200} onMouseDown={handelMouseDown}
            onMouseUp={handleMouseUp} style={animationObject}/>
        </div>
    )
}