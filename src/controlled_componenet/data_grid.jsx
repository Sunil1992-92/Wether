import { useState } from "react"
import { Data_Grid } from "../components/controlled_component/datagrid"


export function DataAccessGrid(){

    const [tables]=useState([
        {Name:'Sunil', Role:'Developer',Position:'Senior',Work_Exprience:'2 Years',Salary:45000,Company_Name:'Deloite'},
        {Name:'Sunil', Role:'Developer',Position:'Senior',Work_Exprience:'2 Years',Salary:45000,Company_Name:'Deloite'},
        {Name:'Sunil', Role:'Developer',Position:'Senior',Work_Exprience:'2 Years',Salary:45000,Company_Name:'Deloite'},
        {Name:'Sunil', Role:'Developer',Position:'Senior',Work_Exprience:'2 Years',Salary:45000,Company_Name:'Deloite'},
        
    ])
    
    const[products]=useState([{Name:'Tv',Price:45500},{Name:'Mobile',Price:50000}]);
    const[employee]=useState([
        {FirstName:'Sunil', LastName:'Kumar', Designetion:'Developer',Salary:25000},
        {FirstName:'Anil', LastName:'Kumar', Designetion:'Manager',Salary:45000},
        {FirstName:'Ankit', LastName:'Kumar', Designetion:'Developer',Salary:20000},
    ])
    return(
        <div className="container-fluid">
            <Data_Grid caption='Products Info' data={products}/>
            <hr />
           < Data_Grid caption='Employee' data={employee}/>
            <hr />
              < Data_Grid caption='Employee' data={tables}/>

        </div>
    )
}