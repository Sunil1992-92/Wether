// In this file we use a custome hook by creating filterdDaata "../Custom_Hook/use_search"

import { useEffect, useInsertionEffect, useState,useLayoutEffect} from "react";
import { useSearch } from "../Custom_Hook/use_search";

export function Search_Demo_InsertationEffect(){

    const[topics]=useState(['HTML Project','Web Based Application','HTML Tutorial','CSS Tutorial',
        'CSS Project','React Project','React Tutorial']);

        const[str,setStr]=useState('');

        let filteredData=useSearch(str,topics)

    function handleChange(e){
        setStr(e.target.value);
    }

    useEffect(()=>{},[])

    useInsertionEffect(()=>{
        const style=document.createElement('style');
        style.innerHTML=`
        .container{
        width:200px;
        border:1px solid black;
        padding:20px;
        }`

        document.querySelector('head').appendChild(style);

    },[])
        return (
            <div className="container">
                <h3>Search</h3>
                <div>
                    <input type="text" onChange={handleChange} placeholder="search string ..." />
                </div>
                <div>
                   <ul>
                     {
                      filteredData.map(topics=><li key={topics}>{topics}</li>)  
                    }
                   </ul>
                </div>

            </div>
        )
}