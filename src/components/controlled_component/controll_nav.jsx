import { NavBar } from "../../controlled_componenet/controlled_components"
export function Controll_Demo(){

    return(
        <div className="container-fluid">
            <NavBar layout='horizontal' theme='bg-primary text-white' brand='Shoping' logo='bi bi-bag' menuitems={['Home','Faishon','Contact','About us']} />

            <NavBar layout='Vertical' theme='bg-primary text-white' brand='Shoping' logo='bi bi-bag' menuitems={['Menu','File','View','Edit','Help']} />
        </div>
        
    )
}