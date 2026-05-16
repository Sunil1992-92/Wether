import { useFormik } from "formik"
import * as yup from "yup"

export function Yup_Form_Validation(){

    const formik=useFormik({
        initialValues:{
            UserName:'',
            Mobile:'',
            City:'-1',
            Gender:''
        },
        validationSchema:yup.object({
        UserName:yup.string().required('Name Required').min(4,'Name To Sort'),
        Mobile:yup.string().required('Mobile Required').matches(/^\+91\d{10}$/,'Invalid Mobile'),
        City:yup.string().notOneOf(['-1'],'Plz Select City'),
        Gender:yup.string().required('Plz Select Your Gender')
        }),
        onSubmit:(data)=>{
            console.log(data);
        }
    })


    return(
        <div className="container-fluid d-flex justify-content-center border border-2 w-25 mt-4 p-4">
           
            <form  onSubmit={formik.handleSubmit} noValidate>
                 <h1>Register User</h1>
                <dl>
                    <dt>User Name</dt>
                    <dd><input type="text" name="UserName" onChange={formik.handleChange} /></dd>
                    <dd className="text-danger">{formik.errors.UserName}</dd>
                    <dt>Mobile</dt>
                    <dd><input type="text" name="Mobile" onChange={formik.handleChange} /></dd>
                     <dd className="text-danger">{formik.errors.Mobile}</dd>
                    <dt>Choose City</dt>
                    <dd>
                        <select onChange={formik.handleChange} name="City">
                            <option value="-1">Select City</option>
                            <option>HYD</option>
                            <option>Lucknow</option>
                            <option>Delhi</option>
                        </select>
                    </dd>
                     <dd className="text-danger">{formik.errors.City}</dd>
                    <dt>Gender</dt>
                    <dd>
                        <input type="radio" name="Gender" value='Male' onChange={formik.handleChange} /><label>Male</label>
                         <input type="radio" name="Gender" value='Female' onChange={formik.handleChange} /><label>Male</label>
                    </dd>
                     <dd className="text-danger">{formik.errors.Gender}</dd>
                </dl>
                <button type="submit">Submit</button>
            </form>

        </div>
    )
}