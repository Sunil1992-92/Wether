

export function Event_Binding(){
    function handelClick(e){
        
        document.write(`
            Button Id ${e.target.id}<br/>
            Button Name ${e.target.name}<br/>
            Button PosiionX ${e.clientX}<br/>
            Button PositionY ${e.clientY}

            `)

    }

   

    return(
        <div className=" container-fluid m-3">
            <h3>Event Binding</h3>

            <button id="btnInsert" onClick={handelClick} name="insert">Insert</button><br/>
            
        </div>
    )
}