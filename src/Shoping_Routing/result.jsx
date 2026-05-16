import axios from "axios";
import { useEffect, useState } from "react";
import { useSearchParams,Link } from "react-router-dom"


export function Shoping_Result(){

    const[querystring]=useSearchParams();
    const[products,setProducts]=useState([]);

    useEffect(()=>{
        let text =querystring.get('search') || "";
        axios.get(`http://localhost:3000/products`)
        .then(response=>{
            let result=response.data.filter(product=>product.Title.toLowerCase().includes(text.toLowerCase()));
            
            setProducts(result);
        })
    },[querystring])
  
    return(
        
   <div className="container-fluid">
        <h1>Search Result</h1>
        <ul>
            {
                products.map(product=><li key={product.Title}>{product.Title}-{product.Price}</li>)
            }
        </ul>
        <Link to='/home'>Home</Link>
    </div>
    )
}