import { useEffect, useState } from "react";

export function Ajax_Data_Binding(){
    const[product,setProduct]=useState({title:null,image:null,rating:{rate:0,rating:0,review:0},
    features:[],price:0})

    function LoadProduct(){
        let http=new XMLHttpRequest();
        http.open("get","product.json",true);
        http.send();
        http.onreadystatechange=function(){
            if(http.readyState===4){
                setProduct(JSON.parse(http.responseText));
            }
        }
    }

    useEffect(()=>{
        LoadProduct();
    },[])

    return(
        <div className="container-fluid">
            <div className="row mt-5">
                <div className="col-3">
                    <img src={product.image} width="100%" />

                </div>
                <div className="col-6">
                    <div className="fs-4 fw-bold">{product.title}</div>
                    <div>
                        <span className="badge bg-success text-white">{product.rating.rate}
                            <span className="bi bi-star-fill"></span></span>
                        <span>{product.rating.rating.toLocaleString('en-in')} ratings & 
                            { product.rating.review.toLocaleString('en-in')} Reviews
                        </span>
                    </div>
                    <div className="mt-2 h2">
                        {
                            product.price.toLocaleString('en-in',{style:"currency",currency:'INR',minimumFractionDigits:0,
                                maximumFractionDigits:0})
                        }
                        
                    </div>

                    <div>
                        <ul className="my-2 list-unstyled">
                            {
                                product.features.map(feature=>
                                    <li className="my-2" key={feature}>{feature}</li>
                                )
                            }
                        </ul>
                    </div>

                </div>

                <div className="col-3 h2">
                            {
                                product.price.toLocaleString('en-in',{style:"currency", currency:'INR'})
                            }

                            <div>
                              <span className="badge bg-success text-white">{product.rating.rate}
                                <span className="bi bi-star-fill"></span>
                              </span>
                                        
                            </div>
                </div>
                

            </div>
            

        </div>
    )
}