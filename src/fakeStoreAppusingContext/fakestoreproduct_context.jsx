import axios from "axios"
import { useContext, useEffect, useState } from "react"
import { CategoryContext } from "./fakestoreindexContext"

export function FakeStoreProduct_Context({onAddClick}){
    const[products,setProducts]=useState([{id:0,title:null,description:null,image:null,
    category:null,price:0,rating:{rate:0,count:0}}])
    let context=useContext(CategoryContext)

    function LoadProducts(){
       if(context===''){
         axios.get(`https://fakestoreapi.com/products`)
        .then(responce=>{
            setProducts(responce.data);
            console.log(responce);
        })

       }else{
        axios.get(`http://fakestoreapi.com/products/category/${context}`)
        .then(responce=>{
            setProducts(responce.data)
        })
       }
    }

    useEffect(()=>{
        LoadProducts();
    },[context]);

    function handleAddClick(product){
        onAddClick(product)
    }
    
    return(
        <div className="d-flex flex-row flex-wrap overflow-auto" style={{height:"500px"}}>
            {
                products.map(product=>
                    <div className="card mt-2" key={product.id} style={{width:'200px'}}>
                        <img className="card-img-top" src={product.image} height="120px"/>

                        <div className="card-header">
                            {product.title}

                        </div>
                        <div className="card-body">
                            <div>{product.price.toLocaleString('en-us',{style:"currency",currency:"USD"})}</div>

                        </div>
                        <div className="card-footer">
                            <button className="btn btn-warning w-100" onClick={()=>handleAddClick(product)}>Add To Cart</button>

                        </div>

                    </div>
                )
            }
            
        </div>
    )
}