import axios from "axios";
import { useEffect, useState } from "react"

export function SmartPhoneDetails(props){

     //axios.get(`https://dummyjson.com/products/search?q=${props.phone}`)


    const phone_url=`https://dummyjson.com/products/category/beauty`

    // const [phone,setPhone]=useState({products:[{id:0,title:null,description:null,category:null,
    // price:0,rating:0,tag:[],brand:null,dimensions:{width:0,height:0,depth:0},warrantyInformation:null,
    // shippingInformation:null,availabilityStatus:null,images:[],thumbnail:null
    // }]}); 

    const [phone,setPhone] = useState({products:[]});
    const[rating,setRating]=useState({products:[]})

    function Rating({value}){
        if(value>=4){
        return(
            <>
            <span className="bi bi-star-fill text-success"></span>
            <span className="bi bi-star-fill text-success"></span>
            <span className="bi bi-star-fill text-success"></span>
            <span className="bi bi-star-fill text-success"></span>
            <span className="bi bi-star-fill text-success"></span>
            </>
            )
        }

        else if(value>=3){
            return(
                <>
                <span className="bi bi-star-fill text-warning"></span>
                <span className="bi bi-star-fill text-warning"></span>
                <span className="bi bi-star-fill text-warning"></span>
                <span className="bi bi-star-fill text-warning"></span>
                </>
            )
        }else {
            return(
                <>
                <span className="bi bi-star-fill text-danger"></span>
                <span className="bi bi-star-fill text-danger"></span>
                <span className="bi bi-star-fill text-danger"></span>
                </>
            )
        }

    }

    function LoadPhone(){
    if(props.phone !== ''){
    axios.get(`https://dummyjson.com/products/search?q=${props.phone}`)
        .then(response=>{
        setPhone(response.data);
    })

    }
    else if(props.category !== ''){
    axios.get(`https://dummyjson.com/products/category/${props.category}`)
   .then(response=>{
    setPhone(response.data);
    if(response.data.products.length === 0){
         alert("Item Not Found");
      }
     })
    }

 else{
    axios.get(phone_url)
   .then(response=>{
      setPhone(response.data);
    })
    }
}

    useEffect(()=>{
        LoadPhone();
    },[props.phone,props.category])

    return(
        <div className="d-flex flex-row flex-wrap " style={{height:`100vh`}}>

           {
            phone.products.map((item)=>{
                return(
                          
                    <div key={item.id} className="card mx-3 mt-2 p-2" style={{width:'400px'}}>
                            <img src={item.thumbnail} height={'300px'} className="card-img-top"/>
                            <div className="card-header">
                               <div className="d-flex justify-content-between">
                                 <span className="bi bi-phone fs-5 fw-bold">{item.title}</span><br />
                                <span>{item.price} $</span>
                               </div>
                            </div>
                             
                             <div className="card-body">
                                <div className="d-flex justify-content-between">
                                    <div>
                                    <ul>
                                    <li>Height: {item.dimensions?.height} Cm</li>
                                    <li>Width: {item.dimensions?.width} Cm</li>
                                    <li>Depth: {item.dimensions?.depth} Cm</li>
                                </ul>
                                </div>
                                <div>
                                    <span>{item.availabilityStatus}</span><br />
                                    <span>{item.shippingInformation}</span><br />
                                    <Rating value={item.rating}/>

                                </div>
                                
                                </div>
                             </div>

                             <div className="card-footer">
                            <button className="btn btn-warning w-100">Add To Cart</button>
                             </div>

                        </div>                       
                        
                        
                
                    

                )
            })
           }

        </div>
    )
}









