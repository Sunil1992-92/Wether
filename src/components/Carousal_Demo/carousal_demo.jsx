import axios from "axios"
import { useEffect, useRef, useState } from "react"
export function CarouselDemo(){

    const [product,setProduct]=useState({id:0,title:null,image:null,description:null,
    price:0,rating:{rate:0,count:0,category:null}});

    const[status,setStatus]=useState('Slide Show-Manual');

    let productid=useRef(1);
    let thread=useRef(null);

    function LoadProductManually(id){
        axios.get(`https://fakestoreapi.com/products/${id}`)
        .then(responce=>{
            setProduct(responce.data);
        })
    }
    function LoadProductAuto(){
        productid.current=productid.current+1;
        LoadProductManually(productid.current)
    }

    function handleNextClick(){
        productid.current=productid.current+1;
        LoadProductManually(productid.current);
        setStatus('Slide Show-Mannual');
    }

    function handlePrevClick(){
        productid.current=productid.current-1;
        LoadProductManually(productid.current);
        setStatus('Slide Show-Mannual');
    }

    function handleSeekBarChange(e){
        productid.current= e.target.value;
        LoadProductManually(productid.current);
        setStatus('Slide-Show Manual');
    }

    function handlePlayClick(){
        thread.current=setInterval(LoadProductAuto,5000);
        setStatus('Slide Show-Runing');
    }

    function handlePauseClick(){
        clearInterval(thread.current);
        setStatus('Slide Show-Pause');
    }

useEffect(()=>{
   // LoadProductManually()
   LoadProductManually(productid.current);
},[])

    return(
        <div className="container-fluid d-flex justify-content-center mt-4">
            <div className="card mt-4 p-3 w-50">
                <div className="card-header text-center">
                    {product.title}

                    <div className="fw-bold d-flex justify-content-center">[{status}]</div>
                </div>

                <div className="card-body">
                    <div className="row">
                        <div className="col-1 d-flex flex-column justify-content-center align-items-center">
                            <button onClick={handlePrevClick} className="btn btn-dark bi bi-chevron-left"></button>

                        </div>
                        <div className="col-10">
                            <img src={product.image} width='100%' height={300}/>
                            
                        </div>
                        <div className="col-1 d-flex flex-column justify-content-center align-items-center">
                            <button onClick={handleNextClick} className="btn btn-dark bi bi-chevron-right"></button>
                        </div>
                            <div className="mt-3">
                                <input type="range" min={1} max={20} value={productid.current} 
                                onChange={handleSeekBarChange} className="form-range" />
                            </div>
                    </div>
                    <div className="card-footer d-flex justify-content-center">
                        <button onClick={handlePlayClick} className="btn btn-warning m-2 bi bi-play"></button>
                         <button onClick={handlePauseClick} className="btn btn-danger m-2 bi bi-pause"></button>

                    </div>

                </div>

            </div>

        </div>
    )
}