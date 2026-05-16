 import { useState } from "react";
import { FakeStore_Product } from "./fakestoreProduct";


export function FakeStore_Index(){

const[category,setCategory]=useState('');
const[sendCategory,setSendCategory]=useState('');
    function handleChangeCategory(e){
        setCategory(e.target.value);
    }

    function handleSearchClick(){
        setSendCategory(category);
    }
    return(
        <div className="container-fluid">
            <header className="d-flex justify-content-between p-4 bg-body-secondary">
                <div>
                    <span className="bi bi-bag-fill fs-4 fw-bold"> FakeStore App</span>
                </div>
                <div>
                    <div className="input-group">
                        <input type="text" placeholder="search by category" onChange={handleChangeCategory} className="form-control" />
                        <button onClick={handleSearchClick} className="btn btn-warning bi bi-search"></button>
                    </div>
                </div>
                <div>
                    <button className="btn btn-warning bi bi-cart4 badge position-relative">
                        <span className="badge position-absolute rounded rounded-pill bg-danger">2</span>
                    </button>
                </div>
                
            </header>
            <section>
                <FakeStore_Product category={sendCategory}/>
            </section>

        </div>
    )
}










