import { BrowserRouter,Route,Routes } from "react-router-dom";
import { Shoping_Details } from "./shoping.detail";
import { ShopingLogin } from "./shoping_Login";
import { Shoping_Home } from "./shoping_home";
import { Shoping_Products } from "./shoping_product";
import { lazy,Suspense  } from "react";
import { Shoping_Result } from "./result";

// In This File complusary run this cmd "nmp run api" for local db.json

const ShopingHome = lazy(()=>import('./shoping_home'));

export function ShopingIndex(){

    return(
        <div className="container-fluid">
        <BrowserRouter>
        <header className="bg-dark text-light p-3">
            <div className="fs-3 fw-bold bi bi-bag-dash  text-center">
                Shoping
            </div>
        </header>
        <section className="mt-4">
        <Suspense fallback={<div> Loading Please Wait.... </div>}>
            <Routes>

            <Route path="/" element={<ShopingLogin/>} />
            <Route path="/home" element={<Shoping_Home/>} />
            <Route path="/product/:catid" element={<Shoping_Products/>} >
            <Route path="details/:prodid" element={<Shoping_Details/>}/>


            </Route>
            <Route path="results" element={<Shoping_Result/>}/>
            <Route path="login" element={<ShopingLogin/>}/>
            <Route path="/home" element={<ShopingHome/>} />
        </Routes>    

        </Suspense>
        </section>
        
        </BrowserRouter>

    </div>
    )
}