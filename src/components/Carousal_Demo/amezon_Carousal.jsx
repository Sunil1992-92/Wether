import axios from "axios"
import { useEffect, useState, useRef } from "react"

export function Amezon_Carousal_Demo(){

    const[product,setProduct]=useState({id:0,image:null})
    let productid=useRef(1);
    let thread=useRef(null);

    function LoadProduct(id){
        axios.get(`https://fakestoreapi.com/products/${id}`)
        .then(responce=>{
            setProduct(responce.data);
           // console.log(responce.data);
        })
    }
    function handleNextClick(){
        productid.current=productid.current+1;
        LoadProduct(productid.current);
    }

    function handlePrevClick(){
        productid.current=productid.current-1;
        LoadProduct(productid.current);
    }

    useEffect(()=>{
        LoadProduct(productid.current)
        thread.current=setInterval(()=>{
            if(productid.current<=20){
                productid.current++
            }else{
                productid.current=1;
            }
            LoadProduct(productid.current);
        },10000)
    },[])
    return(
        <div className="container-fluid">
            <div className="mt-2">
                <div className="row">
                    <div className="col-1 d-flex justify-content-center align-items-center">
                          <button onClick={handlePrevClick} className="btn btn-dark bi bi-chevron-left"></button>
                    </div>
                    <div className="col-10">
                    <img src={product.image} width='100%' height={500}/>    

                    </div>
                    <div className="col-1 d-flex justify-content-center align-items-center">
                        <button onClick={handleNextClick} className="btn btn-dark bi bi-chevron-right"></button>
                    </div>

                </div>
            </div>

        </div>
    )
}