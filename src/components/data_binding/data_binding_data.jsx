import { useState } from "react";

export function DataBinding(){
const [background]=useState('bg-dark');

return(
<div className={`text-white + ${background} w-25`}>
        Hello
       
    </div>
)

}