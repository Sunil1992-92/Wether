// Note: You Can Render only Specific Container inside component [Partial_view]

import { useState } from "react"
export function Conditional_Rendering_Copmonent(){
    const[username,setUserName]=useState('');
    function handelNameChange(e){
        setUserName(e.target.value);
    }
    function handleSignClick(e){
        sessionStorage.setItem('username',username);
        location.reload();
    }
    function handleSignOut(){
        sessionStorage.removeItem('username');
        location.reload();
    }

    return(
        <div className="container-fluid">
            <header className="p-3 border border-2 d-flex  justify-content-between">
                <span className="fs-3 fw-bold ">Amezon</span>
                <div>
                     {
                  
                    (sessionStorage.getItem('username')===null)?      

                  <div className="input-group">
                    <input type="text" placeholder="User Name" onChange={handelNameChange} />
                    <button className="btn btn-primary" onClick={handleSignClick}>Sign In</button>
                  </div>
                  :

                  <div>
                    <span className="bi bi-person-circle text-danger fw-bold fs-3 mt-2">{sessionStorage.username}</span> <button onClick={handleSignOut} className="btn btn-danger">Signout</button>
                  </div>
                     }
                </div>
            </header>

        </div>
    )
}