
// Note: Hook are not allow in class component because classes are not supportrd function 
// like(useState(),useEffect().. etc) and html form and Form is differnce.

import{Form,Formik,Field,ErrorMessage} from "formik";
import * as yup from "yup";

export function Formik_Component(){
  
    return(
        <div className="container-fluid">
            <h1>Register User</h1>
            <Formik initialValues={{UserName:'',Mobile:''}} validationSchema=
            {yup.object({UserName:yup.string().required('Name Required').min(4, 'Name To short')
            ,Mobile:yup.string().required('Mobile No Required').matches(/^\+91\d{10}$/,'Invalid Mobile')})} 
            onSubmit={(user)=>console.log(user)}>

                <Form>
                    <dl>
                        <dt>User Name</dt>
                        <dd><Field name="UserName" type="text"/></dd>
                        <dd className="text-danger"><ErrorMessage name='UserName'/></dd>
                        <dt>Mobile</dt>
                        <dd><Field name="Mobile" type="text"/></dd>
                         <dd className="text-danger"><ErrorMessage name='Mobile'/></dd>
                    </dl>
                    <button type="submit">Submit</button>
                </Form>
            </Formik>

        </div>
    )

}