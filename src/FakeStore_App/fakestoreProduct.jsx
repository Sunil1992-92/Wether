import { useEffect, useState } from "react"
import axios from "axios"

 export function FakeStore_Product(props){

 const[products,setProducts]=useState([{id:0,title:null,description:null,image:null,
     category:null,price:0,rating:{rate:0,count:0}
 }]);

 function LoadProducts(){
     if(props.category===''){
         axios.get(`https://fakestoreapi.com/products`)
         .then(responce=>{
             setProducts(responce.data);
             console.log(responce)
         })
    }else{
         axios.get(`https://fakestoreapi.com/products/category/${props.category}`)
        .then(responce=>{
            setProducts(responce.data);
        })
    }
}

useEffect(()=>{
    LoadProducts()
},[props.category])

    return(
        <div className="d-flex flex-row flex-wrap overflow-auto " style={{height:`500px`}}>
            {
                products.map(product=>
                    <div className="card mt-2 p-2 " key={product.id} style={{width:`200px`}}>
                        <img src={product.image} className="card-img-top" height="120"/>
                        <div className="card-header overflow-auto" style={{height:'100px'}}>
                            {product.title}
                        </div>
                        <div className="card-body">
                            <div className="fs-6 fw-bold">
                                {product.price.toLocaleString('en-us',{style:"currency",currency:"USD"})}
                            </div>

                        </div>
                        <div className="card-footer">
                            
                                <button className="btn btn-warning w-100">Add to Cart</button>
                            

                        </div>

                    </div>
                )
            }

        </div>
    )
}




