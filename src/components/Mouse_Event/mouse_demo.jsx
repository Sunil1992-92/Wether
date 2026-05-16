import { useEffect, useState } from "react"
import axios from "axios"
import './mouse_demo.css';  
export function Mouse_demo(){

    const [products,setProducts]=useState([{id:0,Image:null}]);
    const [categories,setCotegories]=useState([]);

    const [previewimage,setPreviewImage]=useState('');
    
    useEffect(()=>{
        LoadProduct('all');
        LoadCategory();
    },[])

    function handleMouseOver(e){
        
        setPreviewImage(e.target.src);
    }

    function LoadProduct(categoryName){
        if(categoryName==='all'){
            axios.get(`https://fakestoreapi.com/products`)
             .then(responce=>{
            setProducts(responce.data)
        })
        }else{
            axios.get(`https://fakestoreapi.com/products/category/${categoryName}`)
            .then(responce=>{
                setProducts(responce.data)
            })
        }
    }
    function LoadCategory(){
        axios.get(`https://fakestoreapi.com/products/categories`)
        .then(responce=>{
            responce.data.unshift('all');
            setCotegories(responce.data);
        })
    }

    function handleCategoryChange(e){
        LoadProduct(e.target.value);
    }

    function handleConextMenu(e){
        e.preventDefault();
        alert('Right Click Not Allow')
    }

    return(
       <div className="container-fluid">
        <div className="row mt-4">
            <div className="col-2">
                 <div>
                    <label className="form-label">Selecct Category</label>
                    <select className="form-select" onChange={handleCategoryChange}>
                         
                        {
                           
                            categories.map(category=><option key={category} value={category}>{category.toUpperCase()}</option>)
                        }

                    </select>



                 </div>
                 <div className="overflow-auto mt-4" style={{height:`500px`}}>
                     {
                         products.map( product => <div key={product.id}>
                         <img className="Style-hover" src={product.image} width={50} height={50} onMouseOver={handleMouseOver}/>
                     </div>)
                     }
                 </div>

            </div>

             <div className="col-10">
                <img src={previewimage} width={400} height={600} className="Style-hover" onContextMenu={handleConextMenu} />
            </div>
           </div>
       </div>
    )
}