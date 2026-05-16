import axios from "axios";
import { useEffect, useState } from "react"
import {Link, useOutletContext, useParams } from "react-router-dom";

export function Shoping_Details(){

    const[product,setProduct]=useState({Title:'',Price:0,Rating:0,CategoryId:0});

    let params =useParams();
    let outletContext=useOutletContext()

    function LoadProduct(){
        axios.get(`http://localhost:3000/products/${params.prodid}`)
        .then(response=>{
            setProduct(response.data);
            console.log(response.data)
        })
    }

    useEffect(()=>{
        LoadProduct();
    },[params.prodid])
    
    return(
        <div className="container-fluid">
            <div className="card m-2 p-2" style={{width:'200px'}}>
                <div className="card-header">
                    ProductDetails <br />
                    {outletContext && outletContext[0]?.Title}
                </div>

                <div className="card-body">
                    <dl>
                        <dt>Name</dt>
                        <dd>{product.Title}</dd>
                        <dt>Price</dt>
                        <dd>{product.Price}</dd>
                        <dt>Rating</dt>
                        <dd>{product.Rating} <span className="bi bi-star-fill text-success"></span></dd>
                    </dl>

                </div>

            </div>

        </div>
    )
}