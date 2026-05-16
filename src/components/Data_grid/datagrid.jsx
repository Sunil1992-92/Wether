import { useState } from "react";
import { DataGrid2 } from "../controlled_component/datagrid2";

export function DataGrid(){
    
    const[product]=useState([
        {ProductId:1, ProductName:'Mobile',Price:55500,Brand:'Samsung', Stock:'Available'},
         {ProductId:2, ProductName:'TV',Price:5500,Brand:'LG', Stock:'Available'},
          {ProductId:3, ProductName:'Laptop',Price:55500,Brand:'Accer', Stock:'Not Available'},
           {ProductId:4, ProductName:'Washing Machie',Price:5500,Brand:'Samsung', Stock:'Available'}
    ])
    return(
        <div className="container-fluid">
            <h1>Data Grid-1</h1>
                <DataGrid2 theam="table-primary" caption="Employee Details" feild={['FirstName','LastName','Designetion']}
                record={[{FirstName:'Sunil',LastName:'Kumar',Designetion:'Devoloper'},
                    {FirstName:'Sunil',LastName:'Kumar',Designetion:'Devoloper'},
                    {FirstName:'Anil',LastName:'Kumar',Designetion:'Manager'},
                    {FirstName:'Ankit',LastName:'Kumar',Designetion:'Team Leader'},
                   
                ]}/>

                  <DataGrid2 theam="table-dark" caption="Product Details" feild={['ProductId','ProductName','Price','Brand','Sttock']} record={product}/>

            
        </div>
    )
}