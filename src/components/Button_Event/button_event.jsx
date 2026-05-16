export function Button_Demo(){

function handleDoubleClick(){
    window.open('iphoneb.PNG','IPhone', 'width=300,height=500')
}
 
function handleContextMenu(e){
        e.preventDefault();
        alert('Right Click not allow');
        return false;
    
}
    return(
        <div className="container-fluid" onContextMenu={handleContextMenu} style={{height:'100vh'}}>
            <h2>Button Event</h2>

            <img src="iphoneb.PNG" width={100} height={100} onDoubleClick={handleDoubleClick}/>

            <p>Double Click To View Large</p>
        </div>
     )
}