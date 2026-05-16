import { useState } from "react";

export function Array_Manupulation(){

    var [category]=useState(['Home','Offer','Contact','Aboutus','Mobile','hello',9415576098])
      
    return(
        <div>
            <h3>Categories</h3>
            <nav className="input-group">
                {
                    category.map(category=><button className="btn btn-danger">{category}</button>)
                }
            </nav>

            <ol>
                {
                    category.map(category=><li className="list list-unstyled">{category}</li>)
                }
            </ol>
                <select>
                    {
                        category.map(category=><option>{category}</option>)
                    }
                </select>



        </div>
    )
}