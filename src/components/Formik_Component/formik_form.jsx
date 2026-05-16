// Note: Formik "Form" can return from state properties which include 
// (dirty,touched,isValid,error ..etc)

import{Form,Formik,Field,ErrorMessage} from "formik";
import * as yup from "yup";

export function Formik_form_Component(){
    
    return(
        <div className="container-fluid d-flex justify-content-center mt-3 ">
            <Formik initialValues={{UserName:'',Mobile:''}} validationSchema={
                yup.object({UserName:yup.string().required('User Name Reqiured')
                    .min(4,'Name To short'),Mobile:yup.string()
                    .required('Mobile No required').matches(/^\+91\d{10}$/,'Invalid Mobile No.')
                })} onSubmit={user=>{console.log(user)}}>
                
                {
                    form=>
                    <Form className="border border-3 p-3 mt-4">
                    <dl>
                        <dt>User Name</dt>
                        <dd><Field name='UserName' type='text'/></dd>
                        <dd className="text-danger"><ErrorMessage name='UserName'/></dd>
                        <dt>Mobile</dt>
                        <dd><Field name='Mobile' type='text'/></dd>
                        <dd className="text-danger"><ErrorMessage name="Mobile"/></dd>

                    </dl>
                    <button disabled={(form.isValid)?false:true} type="submit">Submit</button>
                </Form>

                }
                

            </Formik>

        </div>
    )
}