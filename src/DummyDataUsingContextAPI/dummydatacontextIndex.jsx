import { createContext, useEffect, useState } from "react"
import { DummyDataContextDetail } from "./DummyDataDetailContext";
import axios from "axios";

export let CategoryContext=createContext(null);
export function DummyDataIndexContext(){

    const[categories,setCotegories]=useState([]);
    const[cartItems,setCartItems]=useState([]);
    const[cartCount,setCartCounts]=useState(0);
    //const[products,setProducts]=useState([]);
    const[searchText,setSearchText]=useState("");

    

    function handleSearchClick(e){
        setSearchText(e.target.value);
    }



    function LoadCategory(){
        axios.get(`https://dummyjson.com/products/categories`)
        .then(response=>{
            setCotegories(response.data);
            //console.log(response.data);

        })
    }

    function handleChieldClick(product){
        alert('Item Added To Cart');
        cartItems.push(product);
        setCartCounts(cartItems.length);
            
    }

    useEffect(()=>{
        LoadCategory();
    },[])


    return(
        <div className="container-fluid">
            <header className="d-flex justify-content-between p-4 bg-danger-subtle">
                <div>
                    <span className="bi bi-bag-dash fs-4 fw-bold"> Shoping App</span>
                </div>
                <div>
                    <div className="input-group">
                        <input onChange={handleSearchClick} type="text"  className="form-control" />
                        <button className="btn btn-dark bi bi-search"></button>
                    </div>
                </div>
                <div>
                    <button data-bs-toggle="offcanvas" data-bs-target="#CartItem" className="badge btn bi bi-cart4 bg-warning fs-5 fw-bold position-relative">
                    <span className="badge bg-danger rounded rounded-pill position-absolute">{cartCount}</span>

                </button>
                </div>

                <div className="offcanvas offcanvas-end" id="CartItem">
                <div className="offcanvas-header">
                     <h2>Your Cart Item</h2>
                    <button className="btn btn-close" data-bs-dismiss="offcanvas"></button>
                </div>  
                <div className="offcanvas-body">
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Price</th>
                                <th>Preview</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                cartItems.map(item=>
                                
                                    <tr key={item.id}>
                                        <td>{item.title}</td>
                                        <td>{item.price}</td>
                                        <td>
                                            <img src={item.thumbnail} style={{width:'100px',height:'100px'}} />
                                        </td>
                                    </tr>
                                )
                            }
                        </tbody>
                    </table>
                    
                </div> 
                
                
                </div>


            </header>
            <section className="row">
                <div className="col-3 mt-4">
                    <div>
                        {
                            <ul className="list-unstyled">
                            { 
                            
                                categories.map(item=>
                                    <li className="btn btn-dark d-flex flex-column mt-2 w-75">
                                    <li key={item.slug}>{item.slug.toUpperCase()}</li>
                                    </li>
                                )
                                
                            }
                        </ul> 
                        }
                          
                    </div>

                </div>
                <div className="col-9">
                          
                          <CategoryContext.Provider value={{searchText}}>
                          
                          <DummyDataContextDetail onAddClick={handleChieldClick}/>

                        </CategoryContext.Provider>

                    

                </div>

            </section>
            
        </div>
    )
}