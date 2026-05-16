import { useEffect, useState } from "react"

export function Session_Demo(){

    const[userName,setUserName]=useState('');
    function handleUserName(e){
        setUserName(e.target.value);
    }

    function handleSearchClick(){
        localStorage.setItem("username",userName);
        window.location.reload();
       
    }

  function handleSignout(){
    localStorage.removeItem('username',userName);
    window.location.reload();
    
  }



    return(
        <div className="container-fluid">
            <header className="d-flex p-3 justify-content-between bg-body-secondary">
                <div>
                    <span className="fs-3 fw-bold bi bi-youtube">Youtube</span>
                </div>
                {
                   ( localStorage.getItem('username')===null)
                   ?
                   <div>
                    <div className="input-group">
                        <input onChange={handleUserName} type="text" className="form-control" />
                        <button onClick={handleSearchClick} className="btn btn-warning bi bi-search"></button>
                    </div>
                </div>
                :
                <div>
                    {
                        <div className="fs-4 fw-bold bi bi-person-circle">{localStorage.getItem('username')}
                        <button onClick={handleSignout} className="btn btn-danger mx-2">Signout</button>
                        </div>
                        
                    }
                </div>
                }
            </header>

        </div>
    )
}