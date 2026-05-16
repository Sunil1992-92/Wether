// import { useState } from "react";
// import { SmartPhoneDetails } from "./SmartPhone_Details";

// export function SmartPhoneIndex(){

//     const[sendPhone,setSendPhone]=useState('');
//     const[phone,setPhone]=useState('');

//     function handleChangePhone(e){
//         setPhone(e.target.value);
//     }

//     function handleSearchClick(){
//         setSendPhone(phone)
//     }

//     return(
//         <div className="container-fluid">
//             <header className="d-flex justify-content-between p-3 bg-body-tertiary">
//                 <div>
//                     <span className="bi bi-phone-fill fs-4 fw-bold">SmartPhone App</span>
//                 </div>
//                 <div>
//                     <div className="input-group">
//                         <input type="text" onChange={handleChangePhone} placeholder="Search phones.." className="form-control" />
//                         <button onClick={handleSearchClick} className="btn btn-warning bi bi-search"></button>
//                     </div>
//                 </div>
//                 <div>
//                     <button className="btn btn-warning bi bi-cart4"></button>
//                 </div>
//             </header>

//             <section className="row">
//                 <div className="col-4">
//                     <div className="mt-3 w-50">
                        
//                         <select className="form-select">
                        
//                         </select>
//                     </div>
//                 </div>

//                 <div className="col-8">
//                         <SmartPhoneDetails phone={sendPhone}/>
//                 </div>
                
//             </section>

//         </div>
//     )
// }


import { useEffect, useState } from "react";
import { SmartPhoneDetails } from "./SmartPhone_Details";
import axios from "axios";

export function SmartPhoneIndex(){

    const[category,setCategory]=useState('');
    const [categories,setCategories] = useState([]);
    const[sendPhone,setSendPhone]=useState('');
    const[phone,setPhone]=useState('');

    function handleChangePhone(e){
        setPhone(e.target.value);
    }

    function handleSearchClick(){
        setSendPhone(phone)
    }

    useEffect(()=>{
        axios.get(`https://dummyjson.com/products/categories`)
        .then(response=>{ 
            setCategories(response.data)
        })
    },[])

    return(
        <div className="container-fluid" style={{height:"100vh"}}>
            <header className="d-flex justify-content-between p-3 bg-body-tertiary">
                <div>
                    <span className="bi bi-phone-fill fs-4 fw-bold">SmartPhone App</span>
                </div>
                <div>
                    <div className="input-group">
                        <input type="text" onChange={handleChangePhone} placeholder="Search phones.." className="form-control" />
                        <button onClick={handleSearchClick} className="btn btn-warning bi bi-search"></button>
                    </div>
                </div>
                <div>
                    <button className="btn btn-warning bi bi-cart4"></button>
                </div>
            </header>

            <section className="row">
                <div className="col-4">
                    <div className="mt-3 w-50">
                        
                        <select className="form-select" onChange={(e)=>setCategory(e.target.value)}>
                            <option value="">Select Category</option>
                            {
                                categories.map((item)=>{
                                    return(
                                        <option key={item.slug} value={item.slug}>{item.name}</option>
                                    )
                                })
                            }
                        </select>
                    
                
                </div>
                </div>

                <div className="col-8 mt-3">
                        <SmartPhoneDetails phone={sendPhone} category={category} />
                </div>
                
            </section>

        </div>
    )
}