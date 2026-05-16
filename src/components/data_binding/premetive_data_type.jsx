import { useState } from "react"

export function Premitive(){

    const[stock]=useState(true);
    const [value]=useState(0x3314);

    const[productName]=useState('Samsung TV');
    const[price]=useState(prompt("Enter Price"));

    return(
        <div>
            <p>Stock!   {(stock===true)?"Stock Avaliable":"Stock Not Available"}</p>

            <div>
                <p>HexaCode! {value }</p>
            </div>
            <div>
                <h3>Product Details</h3>
                <dt>Name</dt>
                <dd>{productName}</dd>
                <dt>Stock</dt>
                <dd>{(stock===true)?"Available":"Not Availabel"}</dd>
                <dt>Price</dt>
                <dd>{(price===null)?"Price Not Defined":price}</dd>
            </div>
        </div>
    )
}