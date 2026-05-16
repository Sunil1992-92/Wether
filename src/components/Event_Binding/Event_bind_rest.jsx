export function Event_Bind_Rest_operator(){

function HandleClick(event,...params){
    var [id,name,mobile,cities]=params
    document.writeln(`
        id: ${id}<br>
        Name: ${name}<br>
        Cities:${cities}<br>
        Button Id ${event.target.id}
        `);
}

    return(
        <div className="container-fluid">
            <h3> Event bind rest opertor</h3>

            <button id="btnInsert" onClick=
            {(event)=>HandleClick(event,1,'TV','Mobile',['Delhi','HYd','Lucknow'])}
            name="Insert">Insert</button>

        </div>
    )
}