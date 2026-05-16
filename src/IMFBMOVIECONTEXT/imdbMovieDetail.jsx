import axios from "axios"
import { useContext, useEffect, useState } from "react"
import {MovieContext} from "./ImdbIndexContext"

export function ImdbMovieDetailContext({onAddClick}){

    let movieData=useContext(MovieContext)


    const movie_url=`https://www.omdbapi.com/?t=${movieData}&apikey=aefd55fe`
    const[movie,setMovie]=useState({
        Title:'',
        Year:'',
        Released:'',
        Runtime:'',
        Genre:'',
        Actors:'',
        Language:'',
        Country:'',
        Poster:'',
        Response:'',
        Ratings:[{
            Source:'',
            Value:''
        }],
        BoxOffice:'',
        Type:'',

    })

    function LoadMovie(){
        if(movie!==''){
            axios.get(movie_url)
        .then(responce=>{
            if(responce.data.Response==='True'){
                setMovie(responce.data)
            }else{
                alert('Movie Not Found');
            }

        })
            
            
        }
    }

    useEffect(()=>{
        LoadMovie();
    },[movieData])

    function handleAddClick(){
        onAddClick(movie);
    
    }
    return(
        <div className="container-fluid">
           
           <div className="row">
            <div className="col-2">
             <div>
                <select className="form-select ">
                    <option>All</option>
                    <option>All</option>
                    <option>All</option>
                    <option>All</option>
                </select>
             </div>

            </div>





            <div className="col-10">
             <div className="card bg-dark text-light" style={{width:'300px',height:'420px'}}>
            <img src={movie.Poster} width={'100px'} height={'200px'} className="card-img-top"/>
            
            <div className="card-header ">
               <div className="d-flex justify-content-between">
                <div>
                <span className="fs-5 fw-bold "> {movie.Title}</span>
               </div>
               <div>
                 <span className="bi bi-calendar-event"> {movie.Released}</span>
               </div>
               </div>
               <span className="text-primary">{movie.Genre}</span>
               
            </div>

            <div className="card-body">
                <ul className="list-unstyled">
                    <li>Actors:  {movie.Actors}</li>
                    <li>Country: {movie.Country}</li>
                    <li>Total Time: {movie.Runtime}</li>
                    <li>Laungage:  {movie.Language}</li>
                </ul>
                <span>
                    {
                    movie.Ratings?.map((item,index)=>(<span className="text-success" 
                        key={index}>{item.Source}:{item.Value}</span>
                    ))
                    }
                </span>
                 <p className="text-danger">
                Revenue: {formatCurrency(movie.BoxOffice, movie.Country)}
                </p>

            </div>
            
            <div className="card-footer">
                <button onClick={()=>handleAddClick()} className="btn btn-warning w-100">Add To Cart</button>
            </div>

            </div>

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
        currency:currency
    }).format(amount);
}







