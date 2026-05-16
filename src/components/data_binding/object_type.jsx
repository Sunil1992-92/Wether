import { useState } from "react";

export function Object_Type(){
    const [product]=useState({id:2,Name:'Samsung'});

    return(
        <div>
            <p>Product Id:= {product.id}<br/> Product Name:={product.Name}</p>
        </div>
    )
}