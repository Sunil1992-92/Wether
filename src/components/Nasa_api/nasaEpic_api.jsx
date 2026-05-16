import axios from "axios"
import { useEffect, useState } from "react"

export function NasaApi(){


const [images,setImages]=useState([]);
const API_KEY="ErJLiJ2DBcehRXp1xpcngdkG9coJ45CS6qYM9cVk";


useEffect(()=>{
    fetch(`https://api.nasa.gov/EPIC/api/natural?api_key=${API_KEY}`)
   .then(responce=>{
    if(!responce.ok){
        throw new Error("API Error :" +responce.status);
    }
    return responce.json();
   })
   .then(data=>{
    setImages(data);
   })
   .catch(error=>{
    console.log("Fetch Error :",error);
   })

},[])



    return(
        <div>
            <div className="d-flex justify-content-between p-3" style={{backgroundColor:" rgb(47, 47, 56)"}}>
                <h3 className="bi bi-rocket-fill text-success"> Epic Explorer</h3>
            
            
                <nav className="d-flex gap-3 text-white">
                    <span>Home</span>
                    <span>Epic Imegary</span>
                    <span>About</span>
                    <span>API Doc</span>
                </nav>
            </div>
                <div className="text-white p-4" style={{backgroundColor:"black"}}>
                    <h3>EPIC:Earth Polychromatic Imaging Camera</h3>
                    <div>
                        <div className="d-flex justify-content-between">
                            <p>Real Time insight from NASA's DISCOVER satelite providing full-desc view earh from
                        <br/>the L1 Lagrangian point
                        </p>
                        <div className="p-3 border border-1 rounded rounded-5 w-25 d-flex justify-content-center">System Online: Live Feed Active</div>
                        </div>
                    </div>
                </div>

                <div className="row d-flex justify-content-evenly text-white p-4" style={{backgroundColor:"rgb(47, 47, 56)"}}>
                    <div className="col">
                        <span>Observation Date</span><br/>
                        <input type="date" className="form-control"/>
                    </div>
                        <div className="col">
                        <span>Image Type</span><br/>
                        <select className="form-control">

                        </select>
                        
                         </div>

                         <div className="col">
                        <span>KeyWord / Image Id</span><br/>
                        <input type="text" className="form-control"/>
                    </div>
                    <div className="col">
                        <br/>
                        <button className="btn btn-primary bi bi-search rounded rounded-5"> Excutive Search</button>
                    </div>



                  <div className="mt-3 d-flex justify-content-center">
    <table className="table table-hover">
        <thead>
            <tr>
                <th>Date Time UTC</th>
                <th>Image ID</th>
                <th>Earth Coordinate</th>
                <th>Sat Distance</th>
                <th>Action</th>
            </tr>
        </thead>

        <tbody>
            <tr>
                <td>Hii</td>
                <td>Hiii</td>
                <td>Hii</td>
                <td>Hii</td>
                <td>Hii</td>
            </tr>
        </tbody>
    </table>
</div>



                </div>

                

        


        </div>
    )
}