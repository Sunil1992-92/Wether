import{BrowserRouter,Routes,Route,Link} from "react-router-dom";
import { TutorialHome } from "./TutorialHome";
import { JavaTutorial } from "./JavaTutorial";
import { Tutorial_React } from "./Tutorial_React";
import { WetherIndex } from "../WetherAppUningContext/wetherContextIndex"; 
import { ImdbIndexContext } from "../IMFBMOVIECONTEXT/ImdbIndexContext";
export function TutorialIndex(){

    return(
        <div className="container-fluid">
            <BrowserRouter>
             <header className="bg-dark text-white p-3 text-center">
            <span className="fs-2 fw-bold">Tutorial </span>
            </header>  
            <nav className="my-4 text-center">
                <span className="mx-4"><Link to="/">Home </Link></span>
                <span className="mx-4"><Link to="/java">Java </Link></span>
                <span className="mx-4"> <Link to="/react"> React </Link></span>
                <span className="mx-4"><Link to="/weather">Weather </Link></span>
                <span className="mx-4"><Link to="/ImdbIndexContext">IMDB MOVIE</Link></span>
            </nav>
                <section>
                    <Routes>
                        <Route path="/" element={<TutorialHome/>}/>
                        <Route path="/java" element={<JavaTutorial/>}/>
                        <Route path="/react" element={<Tutorial_React/>}/>
                        <Route path="/weather" element={<WetherIndex/>}/>
                        <Route path="/ImdbIndexContext" element={<ImdbIndexContext/>}/>
                        <Route path="*" element={<div className="text-danger"><h3>Not Found</h3>
                        <p>Page You Requested Not Found</p></div>}/>
                    </Routes>
                </section>

            </BrowserRouter>

        </div>
    )
}