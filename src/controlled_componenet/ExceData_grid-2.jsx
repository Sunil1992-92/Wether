import {DataGrid_Control} from "../controlled_component/excersiseControl_demo/"


export function DataGrid_Control(){
    
    return(
        <div className="Conatiner-fluid">
            <h1>Table_Demo</h1>
            <DataGrid_2_Comp caption="Employee Details" feild={['First Name','Last Name','Designetion','Mo.']}/>
        </div>
    )
}