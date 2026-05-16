import{BrowserRouter, Routes, Route} from "react-router-dom";
import { Dummy_Home } from "./DemmyHome";
import { Dummy_Product } from "./DummyProduct";
import { Dummy_Details } from "./Dummy_Details";
import { SearchDemo } from "./searchDemo";
import { SearchResult } from "./searchresult";

export function Dummy_Index(){


    return(
        <div className="container-fluid">
            <BrowserRouter>
            <header className=" text-center border border-2 mt-2 p-3">
                <h3>Dummy Data Json</h3>

                <SearchDemo/>
            </header>
            <section className="mt-4">
                <Routes>
                    <Route path="/" element={<Dummy_Home/>} />
                    <Route path="products/:category" element={<Dummy_Product/>}  >
                        <Route path="details/:id" element={<Dummy_Details/>}/>

                    </Route>
                    <Route path="results"element={<SearchResult/>}  />
                    <Route path="/home" element={<Dummy_Home />}/>
                    

                </Routes>

            </section>
            </BrowserRouter>
        </div>
    )
}