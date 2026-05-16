import axios from "axios";
import { useEffect, useState } from "react"
import { useCookies } from "react-cookie";
import { Link, useNavigate } from "react-router-dom";

export function Shoping_Home(){

    const [categories,setCategories] = useState([]);
    const [search,setSearch]=useState("");
    const [cookies,setCookies,removeCookies]=useCookies(['username']);
    let navigate=useNavigate();

    function LoadProduct(){
        axios.get("http://localhost:3000/categories")
        .then(response=>{
            setCategories(response.data);
           // console.log(response.data);
        })
    }

    function handleSignOut(){
    
        removeCookies('username');
        navigate('/login');
    }

    function handleChange(e){
        setSearch(e.target.value);
    }

    function handleSearch(){
        // navigate(`/results?search=${search}`);
           navigate(`/results?search=${search}`);
    }

    useEffect(()=>{
        if(cookies['username']){
            LoadProduct();
        }else{
            navigate(`/login`);
        }

    },[cookies])

   return(
    <div className="container-fluid">

        <div className="d-flex justify-content-between p-2 border border-1">
            <span className="fw-bold">{cookies['username']} - Dashboaed</span>
            <button onClick={handleSignOut} className="btn btn-link">Signout</button>

        </div>

        <ul className="list-group mt-3 w-25">

        {
            categories.map((category)=>{
                return(
                    <li key={category.CategoryId} className="list-group-item list-group-item-primary my-2">
                        <Link to={`/product/${category.CategoryId}`}>
                            {category.Name}
                        </Link>
                    </li>
                )
            })
        }

        </ul>

        <div className="w-25">

             <form method="get" action="/results">
            <div className="input-group">
                <input type="text" name="search" onChange={handleChange} placeholder="search" className="form-control" />
                <button onClick={handleSearch} className="btn btn-dark bi bi-search"></button>
            </div>
            
            </form>

        </div>

    </div>
   )
}