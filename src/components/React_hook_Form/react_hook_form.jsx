import {useForm} from "react-hook-form"
export function HookFormDemo(){

const {register,handleSubmit,formState:{errors}}=useForm();

    const Submit=(data)=>{
        console.log(data);
    }
    return(
        <div className="container-fluid">
            <h3>Register</h3>
            <form onSubmit={handleSubmit(Submit)}>
                <dl>
                    <dt>User Name</dt>
                    <dd><input type="text" {...register('UserName',{required:true,minLength:4})} name="UserName"  /></dd>
                    <dd className="text-danger">
                        {
                            (errors.UserName?.type==='required')?<span>User Name Required</span>:<span></span>
                            &&
                            (errors.UserName?.type==='minLength')?<span>Name to short</span>:<span></span>
                        }
                    </dd>
                    <dt>Mobile</dt>
                    <dd><input type="text" name="Mobile" {...register('Mobile',{pattern:/^\+91\d{10}$/})} /></dd>
                    <dd className="text-danger">
                        {   
                            (errors.Mobile?.type==='required')?<span>Mobile Number Required</span>:<span></span>
                            &&
                            (errors.Mobile?.type==='pattern')?<span>Invalid Mobile</span>:<span></span>
                           
                        }
                    </dd>

                </dl>
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}