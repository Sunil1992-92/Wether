import axios from "axios";
import { data } from "react-router-dom";
import React from "react";


export class DemoApiClass extends React.Component{

    constructor(){
        super();
        this.state={
            data:{recipes:[]}
        }
    }

    LoadRecipes(){
        axios.get(`https://dummyjson.com/recipes`)
        .then(response=>{
            this.setState({data:response.data});
        })
    }
    componentDidMount(){
        this.LoadRecipes();
    }
    render(){
        return(
            <div className="container-fluid">
                <ol>
                    {
                        this.state.data.recipes.map(recipe=><li className="fs-5 fw-bold text-success" key={recipe.id}>{recipe.name}</li>)
                    }
                </ol>
            </div>
        )
    }
}