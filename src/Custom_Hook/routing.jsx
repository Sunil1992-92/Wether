 import { useEffect, useState } from "react"
import axios from "axios"

export function Routing(){

    const[products,setProducts]=useState([])

    useEffect(()=>{
       axios.get(`http://localhost:3000/products`)
       .then(response=>{
        setProducts(response.data);
        //console.log(response.data);
       }) 

    },[])
    return(
        <div className="container-fluid">
            <h1>Routing Example</h1>
            <table className="table table-hover">
                <thead>
                    <th>Title</th>
                    <th>Price</th>
                    <th>Rating</th>
                    <th>Actions</th>
                </thead>

                <tbody>
                    {
                        products.map((product)=><tr key={product.id}>
                            <td>{product.Title}</td>
                            <td>&#8377; {product.Price}</td>
                            <td>{product.Rating}</td>
                            <td>
                                <button className="btn btn-warning bi bi-pen-fill"></button>
                                <button className="btn btn-danger bi bi-trash-fill mx-2"></button>
                            </td>
                        </tr>)
                    }
                </tbody>

            </table>
        </div>
    )
}