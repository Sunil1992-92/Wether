import { useState } from "react";
import moment from "moment";
export function Date_Type(){
    const [departure]=useState(new Date());

    {
        return(
            <div>
                {
                    moment(departure).format('dddd MMMM YYYY')
                }
                <p>
                    {
                        moment(departure).format('DD MMMM YYYY')
                        
                    }
                </p>
            </div>
        )
    }
}

export function Regular_Expression(){
    const[mobile]=useState(prompt("Enter Mobile No"));
    {
        return(
            <div>
                {
                    (mobile.match(/^\+91\d{10}$/)?'Varified':'Invalid')
                }
            </div>
        )
    }
}