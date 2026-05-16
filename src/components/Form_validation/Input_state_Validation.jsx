import { useFormik } from "formik"
import * as yup from "yup"

export function Input_State_Validation(){

const formik=useFormik({
    initialValues:{
        UserName:'',
        Mobile:'',
        City:'-1',
        Gander:''
    },
    validationSchema:yup.object({
        UserName:yup.string().required('Name Required').min(4,'Name To Short'),
        Mobile:yup.string().required('Mobile No required').matches(/^\+91\d{10}$/,'Invalid Mobile'),

        City:yup.string().notOneOf(['-1'],'Plz Select City'),
        Gander:yup.string().required('Plz Select Your Gander')
    }),
    onSubmit:(data)=>{
        console.log(data);
    }
})


    return(
        <div className="container-fluid d-flex justify-content-center ">
            <div className="d-flex justify-content-center w-25 mt-5 p-4 border border-3">
             <form onSubmit={formik.handleSubmit} noValidate>
                <h1>User Ragistration</h1>
                <dl>
                    <dt>User Name</dt>
                    <dd><input type="text" name="UserName" {...formik.getFieldProps('UserName')} /></dd>
                    <dd className="text-danger">{formik.errors.UserName}</dd>
                    <dt>Mobile</dt>
                    <dd><input type="text" name="Mobile" onBlur={formik.handleBlur} onChange={formik.handleChange} /></dd>
                     <dd className="text-danger">{formik.errors.Mobile}</dd>
                    <dt>Choose City</dt>
                    <dd>
                        <select onChange={formik.handleChange} name="City">
                            <option value="-1">Select City</option>
                            <option>Hyd</option>
                            <option>Delhi</option>
                            <option>Lucknow</option>
                        </select>
                    </dd>
                     <dd className="text-danger">{formik.errors.City}</dd>
                    <dt>Gander</dt>
                    <dd>
                        <input type="radio" name="Gander" value="Male" onChange={formik.handleChange} /><label>Male</label>
                        <input type="radio" name="Gander" value="Female" onChange={formik.handleChange} /><label>Female</label>
                    </dd>
                     <dd className="text-danger">{formik.errors.Gander}</dd>
                </dl>
                <button disabled={(formik.isValid)?false:true} type="submit"> Submit</button>
                <button className={(formik.dirty)?'d-inline':'d-none'} >Save</button>


                 <div className={`mt-4 texr-danger ${(formik.isValid)?'d-none':'d-block'}`}>
                
                <h3 className="text-danger">Please Check Fallwoing Errors</h3>
                <ul className="text-danger list-unstyled">
                    {
                        Object.values(formik.errors).map(error=><li key={error}>{error}</li>)
                    }
                </ul>
            </div>
            </form>
           </div>

           

        </div>
        
    )
}