import { useContext, useEffect, useState } from "react"
import { WeatheContext } from "./wetherContextIndex"
import axios from "axios";
import moment from "moment";


export function Wether_Detail(){
let weathers=useContext(WeatheContext);

const [now]=useState(new Date());


const[weatherData,setWeatherData]=useState({name:null,main:{temp:0,humidity:0,pressure:0},weather:[{description:null,icon:null}], visibility:null,wind:{speed:0,deg:0}})
const api_url=`https://api.openweathermap.org/data/2.5/weather?q=${weathers}&appid=1318ca6725c69160d346c41fc0612596&units=metric`;

function LoadWeather(){

   axios.get(api_url)
   .then(response=>{
    setWeatherData(response.data);
    console.log(response.data);
   })
}

useEffect(()=>{
LoadWeather()
},[weathers])
return(
    <div className="container-fluid">
        <div>
            <main>
                <div className="row">
                    <div className="mt-4 border border-2 bg-body-tertiary col me-2 ">
                    <span className="fs-3 fw-bold">{weatherData.name}</span><br />
                    <span className="fs-3 fw-bold">{weatherData.main.temp}&deg;C</span><br />
                     <span>{moment(now).format('dddd DD, MMMM YYYY')}</span>
                      
                     </div>

                     <div className="mt-4 border border-2 bg-body-tertiary col me-2">
                        <span className="fs-3 fw-bold">{weatherData.main.humidity} <span className="bi bi-moisture"></span></span><br />
                        <span>{weatherData.main.pressure} <span className="bi bi-speedometer"></span></span> <br />
                        <span>{weatherData.visibility/1000} km <span className="bi bi-eye"></span></span>
                     </div>

                     <div className="mt-4 border border-2 bg-body-tertiary col me-2">
                        <span className="fs-4 fw-bold">[{weatherData.weather[0].description?.toUpperCase()}]</span><br />
                         <img src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`} alt="weather icon"/>
                     </div>

                </div>
            </main>
        </div>
    </div>
)
}