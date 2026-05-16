import React from "react";
export class Demo_Components extends React.Component{
    constructor(){
        super();

        this.state={
           // title:'Class Components',
            catogories:['All','Electronic','faishon','About']
        }
    }
    componentDidMount(){
        this.setState({title:'Welcome To React class Components'})
    }
    render(){
        return(
            <div className="container-fluid">
                <h2>{this.state.title}</h2>
                <ul>
                    {
                        this.state.catogories.map(category=><li key={category}>{category}</li>)
                    }
                </ul>

            </div>
        )
    }
}