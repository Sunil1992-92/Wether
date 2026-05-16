import { data } from "react-router-dom";
import { ToolBox } from "../../controlled_componenet/tool_box";
import axios from "axios";
import React from "react";


export class DemoToolBoX extends React.Component{

    constructor(){
        super();
        this.state={
            data:{recipes:[]}
        }
    }
    LoadRecipes(){
        axios.get(`https://dummyjson.com/recipes`)
        .then(response=>{
            this.setState({data:response.data})
        })
    }
    componentDidMount(){
        this.LoadRecipes();
    }
    render(){
        return(
            <div className="container-fluid">
                <ToolBox brand='Amezon' navItems={['Home','Brands','About','Contact']}   />
                <ol>
                    {
                        this.state.data.recipes.map(recipe=><li key={recipe.id}>{recipe.name}</li>)
                    }
                </ol>
            </div>
        )
    }
}