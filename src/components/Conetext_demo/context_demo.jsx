// NOTE: Data send from parrent to chield at any level of cheild 

import { createContext, useContext, useState } from "react"

let UserContext=createContext(null)

export function Level_1_Chield(){
let user=useContext(UserContext)
    return(
        <div className="container-fluid bg-primary text-white p-4">
            <h5>Level_1_Chield{user}</h5>
            <Level_2_Chield/>
        </div>
    )
}

export function Level_2_Chield(){
let user=useContext(UserContext);
    return(
        <div className="container-fluid bg-danger text-white p-4">
            <h4>Level_2_Chield {user}</h4>
         
        </div>
    )
}



export function Context_Demo(){

    const[user,setUser]=useState();
function handleChange(e){
    setUser(e.target.value)
}

    return(
        <div className="container-fluid bg-dark text-white p-4">
        <h1>Parrent <input type="text"  onChange={handleChange}/></h1>
        
           <UserContext value={user} >
             <Level_1_Chield / >
            </UserContext>

    
        </div>

    )
}