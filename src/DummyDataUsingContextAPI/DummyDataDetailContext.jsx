import { useContext, useEffect, useState } from "react"
import { CategoryContext } from "./dummydatacontextIndex"
import axios from "axios";

export function DummyDataContextDetail({onAddClick}){

    const[product,setProduct]=useState([]);
    let context=useContext(CategoryContext);

    const filterProduct=product.filter(item=>
        item.title.toLowerCase().includes(
            context.searchText.toLowerCase()
        )
    );


    function LoadProduct(){
        axios.get(`https://dummyjson.com/products`)
        .then(response=>{
            setProduct(response.data.products)
            console.log(response.data.products)
        })
    }

     function handleAddClick(){
         onAddClick(product)
     }
    useEffect(()=>{
        LoadProduct()
     },[])

    return(
        <div className="d-flex flex-row flex-wrap overflow-auto mt-5 mx-2" >
            {
                filterProduct.map(item=>
                    <div key={item.id} className="card mx-2" style={{width:'275px',height:'520px'}}>
                        <img src={item.thumbnail } className="card-img-top" />
                        <div className="card-header d-flex justify-content-between">
                            <div>
                                <span className="fs-6 fw-bold">{item.title}</span>
                            </div>
                            <div>
                                <span className="">{item.price}</span>
                            </div>

                        </div>
                        <div className="card-body">
                            <ul className="list-unstyled">
                                <li>Categories: {item.category}</li>
                                <li>Brand: {item.brand}</li>
                                <li>Rating: {item.rating}</li>
                                <li>Warrenty: {item.warrantyInformation}</li>
                            </ul>

                        </div>
                        <div className="card-footer">
                            <button onClick={()=>handleAddClick(product)} className="btn btn-warning w-100">Add To Cart</button>
                        </div>

                    </div>
                )
            }

        </div>
    )
}