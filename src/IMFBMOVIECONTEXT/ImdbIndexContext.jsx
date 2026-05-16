import { createContext, useState } from "react";
import { ImdbMovieDetailContext } from "./imdbMovieDetail";

export const MovieContext= createContext(null);
export function ImdbIndexContext(){

    const[movie,setMovie]=useState('');
    const[sendMovie,setSendMovie]=useState('jaan')
    const[movieItem, setMovieItem]=useState([0]);

    function handleMovieChange(e){
        setMovie(e.target.value);
        console.log(e);
    }

    function handleMovieSearch(){
        setSendMovie(movie);

    }

    function handleCheildClick(movie){
        alert('Added To item');
        setMovieItem(movieItem.length);
        console.log(movieItem);
        
        
    }

    return(
        <div className="container-fluid bg-body-tertiary" style={{height:'100vh'}} >
            <header className="d-flex justify-content-between text-center bg-dark-subtle p-4">
                <div>
                    <span className="text-primary fs-3 fw-bold bi bi-film"> <span className="text-dark fs-3 fw-bold"> Movie Search</span></span>
                </div>
                <div>
                    <div className="input-group">
                        <input type="text" className="form-control" onChange={handleMovieChange} placeholder="search movie by title"/>
                        <button onClick={handleMovieSearch} className="btn btn-primary">Search</button>
                    </div>
                </div>
                
                
                 <div> <span className="bi bi-gear-fill my-3"></span>
            

                    <button data-bs-target='#Movie' data-bs-toggle='offcanvas' className="btn btn-primary badge fs-5 fw-bold bi bi-bell-fill position-absolute">
                    <span className="badge position-relative rounded rounded-pill bg-danger">{movieItem}</span>
                    </button>
                </div>
               
                
                
                


            </header>

            <section className="mt-4">
                <MovieContext.Provider value={sendMovie}>
                    <ImdbMovieDetailContext onAddClick={handleCheildClick} />
                </MovieContext.Provider>
            </section>
            

            <div className="offcanvas offcanvas-end" id="Movie">
                    <div className="offcanvas-header">
                        <h3>Your Movie </h3>
                        <button className="btn btn-close" data-bs-dismiss='offcanvas'></button>
                    </div>

                    <div className="offcanvass-body">
                            <table className="table table-hover">
                                <thead>
                                    <tr>
                                        <th>Movie Name</th>
                                        <th>Duretion</th>
                                        <th>Genure</th>
                                    </tr>
                                </thead>
                                  
                            </table>

                        </div>
                    

                    </div>












        </div>
    )
}