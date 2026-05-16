import { useState } from "react"
import { ImdbMovieDetail } from "./ImdbMovieDetail";

export function ImdbIndex(){

    const[sendMovie,setSendMovie]=useState('');
    const[movie,setMovie]=useState();

    function handleSearchClick(){
        setSendMovie(movie);
    }

    function handleChangeMovie(e){
        setMovie(e.target.value);
    }

    return(
        <div className="container-fluid">
            <header className="d-flex justify-content-between p-3 bg-body-tertiary">
                <div>
                    <span className="fs-3 fw-bold bi bi-camera-video"> Movie</span>
                </div>
                <div>
                    <div className="input-group">
                        <input type="text" onChange={handleChangeMovie} className="form-control" />
                        <button onClick={handleSearchClick} className="btn btn-warning bi bi-search"></button>
                    </div>
                </div>
                <div>
                    <button className="fs-4 fw-bold badge position-relative bi bi-camera-video-off-fill">
                    <span className="position-absolute badge rounded rounded-pill bg-danger text-white">2</span>
                    </button>
                </div>
            </header>
            <section>
                    <ImdbMovieDetail movie={sendMovie}/>
            </section>

        </div>
    )
}