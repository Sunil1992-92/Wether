import axios from "axios";
import { useEffect, useState } from "react";
import { Link, Outlet, useParams } from "react-router-dom"

export function Shoping_Products(){

    let params=useParams();

    const [products,setProducts]=useState([])
    
    function LoadProduct(){
        axios.get(`http://localhost:3000/products`)
        .then(response=>{
            setProducts(response.data.filter(product=>
                product.CategoryId===parseInt(params.catid)
            ));
            //console.log(response.data);
        })
    }

    useEffect(()=>{
        LoadProduct()
    },[params.catid])

    return(
        <div>
            <h4>Products</h4>
            <section className="row">

                <div className="col-4">
                    <ol>
                        {
                            products.map(product=><li key={product.id}><Link to={`details/${product.id}`}>
                            {product.Title}  </Link></li>)
                        }
                    </ol>

                </div>

                <div className="col-8">
                  
                        <Outlet/>
                </div>

            </section>
            <Link to="/">Back To Home</Link>
        </div>
    )
}