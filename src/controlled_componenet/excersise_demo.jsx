export function NavBar(props){

    if(props.layout==='Horizental'){
        return(
        <div className="container-fluid">
            <nav className={`d-flex justify-content-between p-3 align-items-center ${props.theme}`}>
                <div>
                    <span className="bi bi-bag fs-4 fw-bold">{props.Brand}</span>
                </div>

                <div>
                    {
                       props.menuitem.map(item=><span className="mx-4" key={item}>{item}</span>)
                    }
                </div>
                    <div className={`${props.showsignin}`}>
                        <button  className={`${props.themebtn}`}>SignIn</button>
                    </div>

            </nav>

        </div>
    )
    }else{
    
    
    return(
        <div className="container-fluid">
            <nav style={{width:'200px', height:'400px'}} className={`d-flex flex-column justify-content-between p-3 align-items-center ${props.theme}`}>
                <div>
                    <span className="bi bi-bag fs-4 fw-bold">{props.Brand}</span>
                </div>

                <div className="d-flex flex-column">
                    {
                       props.menuitem.map(item=><span  key={item}>{item}</span>)
                    }
                </div>
                    <div className={`${props.showsignin}`}>
                        <button  className={`${props.themebtn}`}>SignIn</button>
                    </div>

            </nav>

        </div>
    )
        }
 }





















