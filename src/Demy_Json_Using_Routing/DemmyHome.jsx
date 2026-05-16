import axios from "axios";
import {useEffect, useState } from "react"
import { Link } from "react-router-dom";

export function Dummy_Home(){


    const[categories,setCateories]=useState([]);

    useEffect(()=>{
        axios.get(`https://dummyjson.com/products/categories`)
        .then(response=>{
            setCateories(response.data);
            console.log(response.data);
        })
    },[])

    return(
        <div className="container-fluid">
            <h1>Dummy Home</h1>
            <ul className="list-unstyled ">
                {
                    categories.map(category=>
                        <li className="border border-1 rounded rounded-2 p-3 text-center bg-primary my-2 w-25" key={category.slug} ><Link className="text-light text-decoration-none btn " to={`/products/${category.slug}`} >{category.name}</Link></li>
                    )
                }
            </ul>
        </div>
    )
}