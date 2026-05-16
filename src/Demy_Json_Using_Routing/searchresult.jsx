import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom"



export function SearchResult(){

    let [searchparam]=useSearchParams();
    const [products,setProducts]=useState([]);
    
    let navigate = useNavigate();  


    function handleBackClick(){
        navigate(`/`)
    }

    


    useEffect(()=>{

        let category=searchparam.get('query')
    
        if(category){
            axios.get(`https://dummyjson.com/products/category/${category}`)
       .then(response=>{
        setProducts(response.data.products)
       })

        }else{
            alert('Category Item Not Found');
        }
        
    },[category])
    return(
        <div>
            <h1>Search Result</h1>
            <div className="d-flex flex-wrap">
                {
                    products.map(product=>
                        <img key={product.id} src={product.images?.[0]} className="mx-2 my-2" width={'100px'}  height={'100px'} />
                    )
                }

            </div>
            <button onClick={handleBackClick} className="btn btn-primary">Back To Home</button>
        </div>
    )
}