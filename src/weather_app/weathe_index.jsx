import { useState } from "react"
import { Weather_Detail } from "./weathedetails";

export function WeatherIndex(){

    const[cityName,setCityName]=useState('');
    const[searchCity,setSeacrhCity]=useState('');

    function handleSearchCityName(e){
        setCityName(e.target.value);
    }
    
    function handleSearchClick(){
        setSeacrhCity(cityName)
    }

    return(
        <div className="container-fluid d-flex justify-content-center bg-secondary" style={{height:"100vh"}}>
           <div className="bg-light border border-1 rounded rounded-2 w-50" style={{height:'400px'}}>
             <header className="d-flex justify-content-between p-4 border border-1"> 
                <div>
                    <span className="bi bi-cloud"> Weather App</span>
                </div>
                    <div>
                        <div className="input-group">
                            <input type="text" placeholder="search by city" onChange={handleSearchCityName} className="form-control" />
                            <button onClick={handleSearchClick} className="btn btn-warning bi bi-search"></button>
                        </div>
                    </div>
                    <div>
                        <span className="bi bi-gear-fill"></span>
                    </div>

            </header>
            <section>
               <Weather_Detail city={searchCity}/>
            </section>
           </div>

        </div>
    )
}