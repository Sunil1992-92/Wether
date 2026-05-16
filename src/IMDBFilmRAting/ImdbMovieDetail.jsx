import axios from "axios";
import { useEffect, useState } from "react"


export function ImdbMovieDetail(props){

    const[movie,setMovie]=useState({Title:'',Year:'',Released:'',Runtime:'',Genre:'',Language:'',
        Actors:'',Poster:'',Country:'',Ratings:[{Source:'',Value:''}],Type:'',BoxOffice:'',
        Response:''
    })

    function LoadMovie(){
       if(props.movie !==''){
         axios.get(`https://www.omdbapi.com/?t=${props.movie}&apikey=aefd55fe`)
        .then(response=>{
           if(response.data.Response ==="True"){
            setMovie(response.data)
           }else{
            alert('Movie Not Found')
           }
        })
       }

    }

    useEffect(()=>{
        LoadMovie();
    },[props.movie])
    
    return(
        <div className="container-fluid">
            
                <div className="card mt-3 " style={{width:'300px',height:'500px'}}>
                    <img src={movie.Poster} className="card-img-top" width={'50px'} height={'200px'} />
                    <div className="card-header">
                        <h4>{movie.Title}</h4>
                       <p><span className="bi bi-calendar-event"> Release Date: {movie.Released}</span></p>
                  </div>
            
                    <div className="card-body">
                        <span className="bi bi-mask"> Gneure: {movie.Genre}</span><br />
                        <span className="bi bi-people-fill"> Actors: {movie.Actors}</span>
                        <span className="bi bi-geo-alt-fill"> Conntry: {movie.Country}</span> <span className="bi bi-translate"> Laungage: {movie.Language}</span>

                        <p>
                            {
                                movie.Ratings.map((item,index)=>(
                                <span className="text-success" key={index}>{item.Source}: {item.Value}</span>
                                ))
                            }
                        </p>
                    </div>
                    <div className="card-footer">
                            <p>
                                Revenue: {formatCurrency(movie.BoxOffice, movie.Country)}
                            </p>
                            <span>{movie.Type}</span>

                    </div>

                </div>
            </div>

    )
}


export function formatCurrency(boxOffice,country){
    let locale="en-us";
    let currency="USD"
    switch(country){
        case "USA":
            locale="en-us"
            currency="USD"
            break;
        case "India":
            locale="en-IN";
            currency="INR";
            break;
        case "UK":
            locale="en-GB";
            currency="GBP";
            break;
        case "France":
        case "Germany":
            locale="de-DE"
            currency="EUR"
        default:
            return "$";
    }
     const amount = Number(boxOffice?.replace(/[^0-9]/g,''));
    return new Intl.NumberFormat(locale,{
        style:"currency",
        currency:currency,
        minimumFractionDigits:0,
        maximumFractionDigits:0
    }).format(amount);
}