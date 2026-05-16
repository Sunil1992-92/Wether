import { useRef } from "react"

export function Form_Demo_UseRef(){

let nameRef=useRef(null);
let mobileRef=useRef(null);

function handleSubmitRef(e){
    e.preventDefault();
    console.log({UserName:nameRef.current.value,MobileNo:mobileRef.current.value});
}
    return(
        <div className="container-fluid d-flex justify-content-center mt-4">
            <div className="p-4 border border-2 rounded rounded-3">
                <form onSubmit={handleSubmitRef}>
                    <h1>Register User Form_Demo_UseRef</h1>
                    <dl>
                        <dt>User Name</dt>
                        <dd><input type="text" ref={nameRef} /></dd>
                        <dt>Mobile</dt>
                        <dd><input type="text" ref={mobileRef}/></dd>
                    </dl>
                    <button type="submit">Submit</button>
                </form>
            </div>

        </div>
    )
}