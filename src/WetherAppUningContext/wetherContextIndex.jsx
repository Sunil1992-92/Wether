import { createContext, useState } from "react"
import { Wether_Detail } from "./weatherDetailContext";


export let WeatheContext=createContext(null);
export function WetherIndex(){

    const[searchCity,setSearchCity]=useState('Ghazipur');
    const[cityName,setCityName]=useState('');
    
    

    function handleSearchCity(e){
        setCityName(e.target.value);
        console.log(e)
    }

    function handleSearchClik(){
        setSearchCity(cityName);
        console.log(cityName);
    }

    

    return(
        <div className="container-fluid">
            <header className="d-flex justify-content-between p-3 bg-body-secondary">
                <div>
                    <span className="fs-3 fw-bold bi bi-cloud"> Weather App</span>
                </div>
                <div className="input-group w-25">
                    <input type="text" placeholder="search by city name" onChange={handleSearchCity} className="form-control" />
                    <button onClick={handleSearchClik} className="btn btn-warning bi bi-search"></button>
                </div>
                <div>
                    <span className="bi bi-geo"></span>
                    <br />
                
                </div>
            </header>
            <section>
                <WeatheContext value={searchCity}>
                    <Wether_Detail/>

                </WeatheContext>
            </section>
        </div>
    )
}