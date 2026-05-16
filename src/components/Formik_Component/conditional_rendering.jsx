//Note: You can Render different components within a component

import { useState } from "react"

export function Login(){
    return(
        <div className="conatiner-Fluid d-flex justify-content-center w-25 border border-2 rounded rounded-2">
                <form>
                    <h3>Login</h3>
                    <dl>
                        <dt>User Id</dt>
                        <dd><input type="text" /></dd>
                        <dt>Password</dt>
                        <dd><input type="text" /></dd>
                    </dl>
                    <button className="btn btn-primary">Login</button>
                </form>
        </div>
    )
}

export function Register(){
    return(
        <div className="container-fluid d-flex justify-content-center w-25 border border-2 rounded rounded-2">
            <form>
                <h3>User Register</h3>
                <dl>
                    <dt>User Name</dt>
                    <dd><input type="text" /></dd>
                    <dt>Mobile</dt>
                    <dd><input type="text" /></dd>
                    <dt>Email</dt>
                    <dd><input type="text" /></dd>
                    <dt>Date o Birth</dt>
                    <dd><input type="text" /></dd>
                    <dt>Aadhar Number</dt>
                    <dd><input type="text" /></dd>
                    <dt>Password</dt>
                    <dd><input type="text" /></dd>
                    <dt>Confirm Password</dt>
                    <dd><input type="text" /></dd>
                </dl>
                <button className="btn btn-primary">Register</button>
            </form>

        </div>
    )
}



export function Conditional_Rendering(){
const[view, setView]=useState('');

function handleViewChange(e){
    if(e.target.value==='Login'){
        setView(<Login/>)
    }else{
        setView(<Register/>);
    }
}


return(
    <div className="container-fluid ">
        <div className="d-block justify-content-center mt-4 p-4">
            <select onChange={handleViewChange}>
            <option>Select View</option>
            <option>Login</option>
            <option>Register</option>
        </select>
        </div>
            <hr />
        {view}
    </div>

)

}