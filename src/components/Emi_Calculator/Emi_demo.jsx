import { useCallback, useEffect, useState } from "react"

export function Emi_Demo(){

const [ammount,setAmmount]=useState(100000);
const [year,setYears]=useState(1);
const [rate,setRate]=useState(9.99);
const [emi,setEmi]=useState(0);

function handleAmmountChange(e){
setAmmount(e.target.value);
CalculateClick()
}

function handleYearChange(e){
    setYears(e.target.value);
    CalculateClick();
}

function handleRateChange(e){
setRate(e.target.value)
CalculateClick();
}

const CalculateClick=useCallback(()=>{                  // function CalculateClick(){} this using call back function 
     let P= parseInt(ammount);
    let R= parseFloat(rate)/12/100;
    let N=parseInt(year)*12;

     let EMI = (P * R * Math.pow(1+R,N)) / (Math.pow(1+R,N) - 1);
    setEmi(EMI);

},[ammount,rate,year])




    return(
        <div className="container-fluid">

            <div className="d-flex justify-content-center mt-3">
                <h1>Personal EMI Loan Calculator</h1>
            </div>

            <div className="row">
                 <div className="col-8 border border-1 rounded p-4 rounded-2" style={{backgroundColor:'rgb(178, 178, 223)'}}>
             <div className="row">
                <div className="col">
                    <label>Loan Ammount</label>
                    
                </div>
                <div className="col d-flex justify-content-end" >
                    <input type="text" className="form-control" value={ammount} onChange={handleAmmountChange}  style={{width:'100px'}}/>
                    
                </div>
                    <input type="range" value={ammount} min={100000} max={5000000} step={10000} onChange={handleAmmountChange}/>
                    <div className="row ">
                        <div className="col">
                            <label>{(25000).toLocaleString('en-in',{style:'currency',currency:'INR',maximumFractionDigits:0})}</label>

                        </div>
                        <div className="col d-flex justify-content-end">
                             <label>{(5000000).toLocaleString('en-in',{style:'currency',currency:'INR',maximumFractionDigits:0})}</label>
                        </div>

                    </div>


                     <div className="col mt-5">
                    <label>Loan Tenure</label>
                    
                </div>
                <div className="col mt-5 d-flex justify-content-end">
                    <input type="number" className="form-control" value={year} min={1} max={7} style={{width:'80px'}} onChange={handleYearChange}/>
                    
                </div>
                    <input type="range" value={year} min={1} max={7} step={1} onChange={handleYearChange} />
                    <div className="row ">
                        <div className="col">
                            <label>1 Year</label>

                        </div>
                        <div className="col d-flex justify-content-end">
                             <label>7 Years</label>
                        </div>

                    </div>

                     <div className="col mt-5">
                    <label>Interest Rate</label>
                    
                </div>
                <div className="col mt-5 d-flex justify-content-end">
                    <input type="number" value={rate} className="form-control " style={{width:'80px'}} />
                    
                </div>
                    <input type="range" min={9.99} max={24.00} step={0.5} value={rate} onChange={handleRateChange}/>
                    <div className="row ">
                        <div className="col">
                            <label>9.99% PA</label>

                        </div>
                        <div className="col d-flex justify-content-end">
                             <label>24% PA</label>
                        </div>

                    </div>
                    
             </div>
            
                    <div className="d-flex justify-content-end mt-2">
                        <button className="btn btn-primary" onClick={CalculateClick}>Calculate</button>
                    </div>


            </div>

            <div className=" col-4 d-flex flex-column align-items-center" style={{backgroundColor:'rgb(178, 178, 223)'}}>
                <div className="mt-4 border border-2 rounded rounded-3 w-50 bg-body-secondary">
                  <div className="d-flex"><label>Your Monthly EMI will be </label></div>
                    <div className="d-flex justify-content-center fs-1 fw-bold">
                        {emi.toLocaleString('en-in',{style:'currency',currency:'INR', minimumFractionDigits:0,maximumFractionDigits:0})}
                        </div>
                        
                   
                </div>
                         <div className="mt-4 ">
                            <p>Ammount Payble</p>
                            <p>Interest Ammount</p>
                            <p>Principle Ammount</p>
                        
                        </div>
                
                
            </div>
            </div>
           

        </div>
    )
}