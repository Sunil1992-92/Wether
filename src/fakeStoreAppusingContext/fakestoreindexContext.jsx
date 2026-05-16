import { createContext, useState } from "react"
import { FakeStoreProduct_Context } from "./fakestoreproduct_context";



export let CategoryContext=createContext(null);

export function FakeStoreIndex_Context(){
    const[category,setCategory]=useState('');
    const[sendCategory,setSendCategory]=useState('');
    const[cartItem]=useState([]);
    const[cartCount,setCartCount]=useState(0);

    function handleCheildClick(product){
        alert(`Added To Cart`);
        cartItem.push(product);
        setCartCount(cartItem.length);
    }

    function handleCategoryChange(e){
        setCategory(e.target.value)
    }

    function handleSearchClick(){
        setSendCategory(category);
    }

    return(
        <div className="container-fluid">
            <header className="d-flex justify-content-between p-3 bg-body-secondary">
                <div className="fs-5 fw-bold">
                    <span className="bi bi-bag-fill"> FakeStore App</span>
                </div>
                <div>
                    <div className="input-group" >
                        <input type="text" placeholder="search by category" onChange={handleCategoryChange} className="form-control" />
                        <button onClick={handleSearchClick} className="btn btn-warning bi bi-search"></button>
                    </div>
                </div>
                <div>
                    <button data-bs-target='#cart' data-bs-toggle='offcanvas' className="btn btn-warning bi bi-cart4 position-relative fs-5 fw-bold" onClick={handleSearchClick}>
                        <span className="rounded rounded-pill badge bg-danger position-absolute">{cartCount}</span>
                    </button>

                    <div className="offcanvas offcanvas-end" id="cart">
                        <div className="offcanvas-header">
                            <h2>Your Cart Items</h2>
                            <button className="btn btn-close" data-bs-dismiss='offcanvas'></button>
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
                                            cartItem.map((item,index)=>(
                                            <tr key={index}>
                                             <td>{item.title}</td>
                                             <td>{item.price}</td>
                                             <td>{item.image}</td>

                                            </tr>
                                        ))
                                    }
                                </tbody>

                            </table>

                        </div>

                    </div>









                </div>
            </header>

            <section>
               <CategoryContext value={sendCategory}>
                <FakeStoreProduct_Context onAddClick={handleCheildClick}/>
               </CategoryContext>
            </section>
        </div>
    )
}