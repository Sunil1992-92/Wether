import React from "react";


export class DemoClassEvent extends React.Component{
    constructor(){
        super();
        this.state={
            msg:''
        }
        this.handleInsert=this.handleInsert.bind(this);
    }

    handleSubmit(){
        alert('Submitted')
    }
    handleInsert(){
        this.setState({msg:'Record Inserted'});
    }
    handleDelete(){
        this.setState({msg:'Record Deleted'});
    }
    handleUpdate(){
        this.setState({msg:'Record Updated'})
    }
    render(){
        return(
            <div className="container-fluid">
                <div className="mt-5">
                <button onClick={this.handleSubmit} className="btn btn-success">Submit</button>
                <button onClick={this.handleInsert} className="btn btn-success mx-2">Insert</button>
                <button onClick={this.handleDelete.bind(this)} className="btn btn-success">Delete</button>
                <button onClick={()=>this.handleUpdate()} className="btn btn-success mx-2">Update</button>
                <p className="mt-4 fs-3 text-danger">{this.state.msg}</p>
                </div>

            </div>
        )
    }
}