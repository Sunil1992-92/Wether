import React from "react";

export class ToolBox extends React.Component{
    constructor(){
        super();
    }

    render(){
        return(
            <nav className="d-flex justify-content-between bg-dark text-white p-2">
                <span className="fs-2 fw-bold bi bi-justify">{this.props.brand}</span>
                {
                    this.props.navItems.map(item=><span className="mx-2" key={item}>{item}</span>)
                }
            </nav>
        )
    }
}