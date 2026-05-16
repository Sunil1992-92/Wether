import{useEffect,useState} from "react"

export function DataBinding(){
    let [user,setUser]=useState('Devid');

    useEffect(()=>{
        setUser('Sam');
    },[])
   
    return(
        <div className="container-fluid border border-3 w-25 mt-5 p-4">
            <h3>Data Binding</h3>
            <p>Hello ! {user}</p>
            <input type="text" value={user} />
        </div>
    )
}