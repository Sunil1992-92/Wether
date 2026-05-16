import { useState } from "react"

export function TutorialHome(){

    const[user,setUser]=useState('');
    const[password,setPossword]=useState('');
    const [msg,setMsg]=useState('');
    function handleChange(e){
        let value=e.target.value
       setUser( value);
       if(value.length<4){
        setMsg ('Name to short')

       }else{
        setMsg ('Varify Name')
       }
    }

    function handlePasswordChange(e){
        let value = e.target.value;
        let pattern = /^\+91\d{10}$/;

        if(pattern.test(value)){
            setPossword ('Varified Password');
        }else{
            setPossword('Password Must be start with +91 ')
        }
    }
    function SubmitClick(){
        console.log('Hello I am Submit');
    }

    return(
        <div className="container-fluid">
            <dl>
                <dt>User Name</dt>
                <dd><input type="text" value={user} onChange={handleChange}/></dd>
                <dd>{msg}</dd>
                <dt>Password</dt>
                <dd><input type="text"  onChange={handlePasswordChange}/></dd>
                <dd>{password}</dd>

            </dl>
            <button className="btn btn-warning" onClick={SubmitClick}>Register</button>

        </div>
    )
}