import axios from "axios";
import { useEffect,useState } from "react";
import { useParams,Link} from "react-router-dom";

export function Dummy_Details(){

    const[product,setProduct]=useState(null);
    let params=useParams();

    useEffect(()=>{
        axios.get(`https://dummyjson.com/products/${params.id}`)
        .then(response=>{
            setProduct(response.data);
            console.log(params.id);
        })

    },[params.id])

    return(
        <div>
            <h2>Product_Deatils</h2>

            {!product && <h4>Loading...</h4>}

            <dl>
                <img src={product?.images?.[0]} width="250px" height="200px"/>

                <dt>Product Title</dt>
                <dd>{product?.title}</dd>

                <dt>Price</dt>
                <dd>₹{product?.price}</dd>

                <dt>Product Rating</dt>
                <dd>{product?.rating}</dd>
            </dl>

            <Link to={`/products/${product?.category}`}> Back To Category </Link>
        </div>
    )
}