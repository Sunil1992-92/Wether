import { useState } from "react"

export function DemoData(){
const [value]=useState(455565)
const[value1]=useState(455445445)
    return(
        <div className="d-flex justify-content-center mt-4">
            <p>Price:{value.toLocaleString('en-in',{style:"currency",currency:'INR'})}</p>
            <p>Price:{value1.toLocaleString('en-us',{style:"currency",currency:'USD'})}</p>
        </div>
    )
}