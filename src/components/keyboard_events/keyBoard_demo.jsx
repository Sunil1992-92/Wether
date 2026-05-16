import axios from "axios";
import { useEffect, useState } from "react";


export function Keynoard_Event_Demo(){

const[users,setUsers]=useState([{user_id:null}]);
const[msg,setMsg]=useState('');
const[errorClass,setErrorClass]=useState('');
const[pwgMsg,setPwdMsg]=useState('')
const[pwdErrorClass,setpwdErrorClass]=useState('');
const[progressWidth,setProgressWidth]=useState({width:''});
const[progressClass,setProgressClass]=useState('')

function VerifyUSer(e){
           
    for(var user of users){
        if(user.user_id===e.target.value){
            setMsg('User Id Taken - Try Another');
            setErrorClass('text-danger')
            break;
        }else{
            setMsg('User Id Available');
            setErrorClass('text-success');
        }
    }
}

function LoadUsers(){
    axios.get('users.json')
    .then(responce=>{
        setUsers(responce.data);
       // console.log(responce.data)

    })
}

function VarifyPassword(e){
if(e.target.value.match(/(?=.*[A-Z])\w{4,15}/)){
    setPwdMsg('Strong Password');
    setpwdErrorClass('text-success');
    setProgressWidth({width:'100%'});
    setProgressClass('bg-success');
}else{
    if(e.target.value.length < 4){
        setPwdMsg('Poor Password -Min 4  chars required');
        setpwdErrorClass('text-danger');
        setProgressWidth({width:'30%'});
        setProgressClass('bg-danger');
    }else{
        setPwdMsg('Week Password - At least one upercase letter required');
        setpwdErrorClass('text-warning');
        setProgressWidth({width:'70%'});
        setProgressClass('bg-warning');
    }
}

}


useEffect(()=>{
    LoadUsers();
},[])

    return(
        <div className="container-fluid m-4">
            <h3>User Register</h3>
            <dl className="w-25">
                <dt>User Id</dt>
                <dd><input  onKeyUp={VerifyUSer} type="text" className="form-control"/></dd>
                <dd className={errorClass}>
                    {msg}
                </dd>



                <dt>Possword</dt>
                <dd><input type="password" className="form-control" onKeyUp={VarifyPassword}/></dd>
                <dd className="progress">
                     <div style={progressWidth} className={`progress-bar ${progressClass}
                    progress-bar-animated progress-bar-striped`}> </div>
                </dd>  

                <dd style={{fontSize:'10px'}} className={pwdErrorClass}>{pwgMsg}</dd>


            </dl>
        </div>
    )
}