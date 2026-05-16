import axios from "axios"
import { useEffect, useState } from "react"
import moment from "moment";

export function Weather_Detail(props){

    
    const api_url=`https://api.openweathermap.org/data/2.5/weather?q=${props.city}&appid=1318ca6725c69160d346c41fc0612596&units=metric`;
    
    const[weatherData,setWeatheData]=useState({name:null,main:{temp:0,humidity:0},weather:[{description:''}]});

    const[now]=useState(new Date());

    function LoadWeatherData(){
        axios.get(api_url)
        .then(async response =>{
            setWeatheData(await response.data);
            console.log(response.data);
        })
    }

    useEffect(()=>{
        LoadWeatherData();
    },[props])

    return(
        <div className="container-fluid">
              <main className="d-flex justify-content-center mt-5">
                 <div>
               <span className="bi bi-geo fs-3 fw-bold">{weatherData.name}</span>
               <br />
               {moment(now).format('dddd DD, MMMM YYYY')};
               <br />

               
         </div>
           <div >
            <span className="fs-3 fw-bold"> {weatherData.main.temp}&deg;C</span>
           <br />
           <br />

           <div>
            <span>[{weatherData.weather[0].description.toUpperCase()}]</span>

           <span>{weatherData.main.humidity} <span className="bi bi-thermometer"> Humidity</span></span>
           </div>
           <br />
           </div>
        
              </main> 
              
        </div>

    )
}
