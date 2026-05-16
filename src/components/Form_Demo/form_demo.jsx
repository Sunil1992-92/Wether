import { use, useState } from "react"

export function Form_Demo(){

const [user,setUserName]=useState('');
const[mobile,setMobile]=useState('');

function handleUSerChange(e){
setUserName(e.target.value)
}

function handleMobileChange(e){
    setMobile(e.target.value);
}

function handleSubmit(e){
    e.preventDefault();

    console.log({UserName:user,Mobile:mobile})

}

    return(
        <div className="container-fluid d-flex justify-content-center mt-5">
            <div className="boeder border-2 rounded rounded-4 bg-warning p-5">
                <form onSubmit={handleSubmit}>
                    <h1>User Register</h1>
                    <dl>
                        <dt>User Name</dt>
                        <dd><input type="text" onChange={handleUSerChange}/></dd>
                        <dt>Mobile</dt>
                        <dd><input type="text" onChange={handleMobileChange}/></dd>        
                    </dl>
                    <button type="Submit">Submit</button>
                </form>
            </div>
        </div>
    )
}