// // In this file we use a custome hook by creating filterdDaata "../Custom_Hook/use_search"

// import { useState } from "react";
// import { useSearch } from "../Custom_Hook/use_search";

// export function Search_Demo(){

//     const[topics]=useState(['HTML Project','Web Based Application','HTML Tutorial','CSS Tutorial',
//         'CSS Project','React Project','React Tutorial']);

//         const[str,setStr]=useState('');

//         let filteredData=useSearch(str,topics)

//     function handleChange(e){
//         setStr(e.target.value);
//     }

//         return (
//             <div className="container-fluid">
//                 <h3>Search</h3>
//                 <div>
//                     <input type="text" onChange={handleChange} placeholder="search string ..." />
//                 </div>
//                 <div>
//                    <ul>
//                      {
//                       filteredData.map(topics=><li key={topics}>{topics}</li>)  
//                     }
//                    </ul>
//                 </div>
              

//             </div>
//         )
// }



import React from "react";
import { useSort } from "../Custom_Hook/use_search";

export function Search_Demo() {
  const data = [5, 2, 9, 1];

  const sortedData = useSort(data);

  return (
    <ul>
      {sortedData.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

