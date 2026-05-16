import axios from "axios";
import { useEffect, useState } from "react"
import { Link, useParams,Outlet, useNavigate } from "react-router-dom"

export function Dummy_Product(){

    const[product,setProduct]=useState([]);

   let params =useParams();           // to collect route parameter
   let nevigate = useNavigate()       // Navigate('path/params')
   
    useEffect(()=>{
        axios.get(`https://dummyjson.com/products/category/${params.category}`)
        .then(response=>{
            setProduct(response.data.products);;
            console.log(params.category)
        })
    },[params.category])

    function handleBackClick(){
        nevigate('/');
    }

    return(
        <div className="container-fluid">
            <h2>Dummy Products</h2>
            <div className="row">
                <div className="col-3">
                    <button onClick={handleBackClick} className="btn btn-primary mt-2 w-100">Back To Category</button>
                    <div className="d-flex flex-wrap" style={{height:'300px'}}>
                {
                  product.map(item=>
                    <div key={item.id} className="card m-2 p-2">
                        <img src={item.images?.[0]} className="card-img-top" style={{width:'50px',height:'75px'}} />
                       
                        <div className="card-footer">
                            <Link to={`details/${item.id}`} className="btn btn-primary bi bi-eye-fill w-100"> Detail</Link>
                         

                        </div>

                    </div>
                  )
                }
            
            </div>

                   
                </div>
               

                <div className="col-9">
                    <Outlet/>

                </div>
                

            </div>
                 
    

          
        </div>
        
    )
}