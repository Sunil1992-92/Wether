import { useState } from "react"
import { NavBar } from "../../controlled_componenet/excersise_demo"
export function ExcerSizeNavBar(){

const[products]=useState(['Home','About','Shop','Faishon'])

    return(
        <div>
             <NavBar layout='Horizental' Brand={'Shoper'} theme={`bg-warning text-white`} themebtn={'btn btn-danger'} menuitem={products}/>
               <NavBar Brand={'Amezon'} theme={`bg-primary text-white`} showsignin={`d-block`} themebtn={'btn btn-dark'} menuitem={['Home','Shop','About us','Contact']}/>
        </div>
    )
}
















