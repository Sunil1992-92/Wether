// import { useState } from "react"

// export function Form_Demo_Excersice(){

// const[user,setUser]=useState('');
// const[mobile,setMobile]=useState('');
// const[city,setCity]=useState('');

// const[user1,setUser1]=useState('')

//     function handleUserChange(e){
//         setUser(e.target.value);
//     }

//     function handleMobileChange(e){
//         setMobile(e.target.value);
//     }

//     function handleCityChange(e){
//         setCity(e.target.value);
//     }

//     function handleSubmit(e){
//         e.preventDefault();
//         setUser1({
//             UserName:user,
//             Mobile:mobile,
//             City: city
//         });
//         console.log(user1);
//     }

//     return(
//         <div className="container-fluid d-flex justify-content-center mt-5">
//             <div className="border border-3 rounded rounded-3 p-5">
//                 <form onSubmit={handleSubmit}>
//                     <h1>Register User</h1>
//                     <dl>
//                         <dt>User Name</dt>
//                         <dd><input type="text" onChange={handleUserChange} /></dd>
//                         <dt>Mobile No</dt>
//                         <dd><input type="text" onChange={handleMobileChange} /></dd>
//                         <dt>City</dt>
//                         <dd>
//                             <select onChange={handleCityChange}>
//                                 <option>Select City</option>
//                                 <option>Delhi</option>
//                                 <option>Hyd</option>
//                                 <option>Lucknow</option>
//                             </select>
//                         </dd>

//                     </dl>
//                     <button type="submit">Register</button>

//                 </form>
//             </div>

//         </div>

//     )
// }



// import { useRef, useState } from "react"

// export function Form_Demo_Excersice(){

// let nameRef=useRef(null);
// let mobileRef=useRef(null);
// let cityRef=useRef(null);

// function handleSubmit(e){
//     e.preventDefault();

//     console.log({
//         UserName:nameRef.current.value,
//         MobileNo:mobileRef.current.value,
//         City:cityRef.current.value
//     });
// }

//     return(
//         <div className="container-fluid d-flex justify-content-center mt-5">
//             <div className="border border-3 rounded rounded-3 p-5">
//                 <form onSubmit={handleSubmit}>
//                     <h1>Register User</h1>
//                     <dl>
//                         <dt>User Name</dt>
//                         <dd><input type="text" ref={nameRef} /></dd>
//                         <dt>Mobile No</dt>
//                         <dd><input type="text" ref={mobileRef} /></dd>
//                         <dt>City</dt>
//                         <dd>
//                             <select ref={cityRef}>
//                                 <option>Select City</option>
//                                 <option>Delhi</option>
//                                 <option>Hyd</option>
//                                 <option>Lucknow</option>
//                             </select>
//                         </dd>

//                     </dl>
//                     <button type="submit">Register</button>

//                 </form>
//             </div>

//         </div>

//     )
// }





import { useRef, useState } from "react"

export function Form_Demo_Excersice(){



function handleSubmit(e){
   e.preventDefault();
    let data=new FormData(e.target);
    console.log({
        UserName:data.get('user'),
        MobileNo:data.get('mobile'),
        City:data.get('city')
    })
}

    return(
        <div className="container-fluid d-flex justify-content-center mt-5">
            <div className="border border-3 rounded rounded-3 p-5">
                <form onSubmit={handleSubmit}>
                    <h1>Register User</h1>
                    <dl>
                        <dt>User Name</dt>
                        <dd><input type="text" name="user" /></dd>
                        <dt>Mobile No</dt>
                        <dd><input type="text" name="mobile" /></dd>
                        <dt>City</dt>
                        <dd>
                            <select name="city">
                                <option>Select City</option>
                                <option>Delhi</option>
                                <option>Hyd</option>
                                <option>Lucknow</option>
                            </select>
                        </dd>

                    </dl>
                    <button type="submit">Register</button>

                </form>
            </div>

        </div>

    )
}