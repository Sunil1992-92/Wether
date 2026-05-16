import { useFormik } from "formik"

export function Form_Validation(){

function ValidateUser(formData){
    let errors={};

    if(formData.UserName.length===0){
        errors.UserName='User name Reqired';
    }else
    if(formData.UserName.length<4){
        errors.UserName="Name To short";
    }else

    if(!formData.Mobile.match(/^\+91\d{10}$/)){
        errors.Mobile='Invalid Mobile'
    }else

    if(formData.City==='-1'){
        errors.City="Please Select City";
    }else

    if(formData.Gender===''){
        errors.Gender="Please Select Your Gender"
    }
        return errors;
    }

const formik=useFormik({
    initialValues:{
        UserName:'',
        Mobile:'',
        City:'-1',
        Gender:''

    },
    validate:ValidateUser,
    onSubmit:(data=>{
        console.log(data);
    })
})

    return(
        <div className="container-fluid d-flex justify-content-center mt-4 p-4 border border-2 w-25">
            
               
                <form onSubmit={formik.handleSubmit} noValidate>
                     <h1>Register User</h1>
                    <dl>
                        <dt>User Name</dt>
                        <dd><input type="text" name="UserName" onChange={formik.handleChange} /></dd>
                        <dd className="text-danger">{formik.errors.UserName}</dd>
                        <dt>Mobile</dt>
                        <dd><input type="text" name="Mobile" onChange={formik.handleChange} /></dd>
                        <dd className="text-danger">{formik.errors.Mobile}</dd>

                        <dt>Chose City</dt>
                        <dd>
                            <select name="City" onChange={formik.handleChange}>
                                <option value='-1'>Select City</option>
                                <option>Hyd</option>
                                <option>Delhi</option>
                                <option>Lucknow</option>
                            </select>
                            
                        </dd>
                         <dd className="text-danger">{formik.errors.City}</dd>
                       
                        <dt>Gender</dt>
                        <dd>
                            <input type="radio" name="Gender" value="Male" onChange={formik.handleChange} /><label> Male</label>
                            <input type="radio" name="Gender" value="Female" onChange={formik.handleChange} /><label> Female</label>
                        </dd>
                        <dd className="text-danger">{formik.errors.Gender}</dd>
                    </dl>
                    <button type="submit">Submit</button>
                </form>
            </div>

        
          
    )
}