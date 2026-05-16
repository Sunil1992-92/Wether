import { useFormik } from "formik"
import * as yup from "yup"

// function verifyAge(DOB) {
//     const birthDate = new Date(DOB);
//     const today = new Date();
//     let age = today.getFullYear() - birthDate.getFullYear();
//     const monthDiff = today.getMonth() - birthDate.getMonth();
//     if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
//         age--;
//     }

//     return age >= 18;
// }
// function Validate_User(formData){
//     let errors={};
//     if(formData.UserName.length===0){
//         errors.UserName='User Name Required'
//     } 
//     if(formData.UserName.length<4){
//         errors.UserName='Name To Short'
//     }
//         if(!formData.Email.includes('@')){
//           errors.Email='InValid Email'  
//         }
//             if(!verifyAge(formData.DOB)){
//                 errors.DOB='Age Must Be 18+';
//         }
//             if(!formData.Password.match(/^\d{10}$/)){
//                 errors.Password='Passowrd Must be 10 digit';
//         }
//             if(formData.Password !== formData.ConfirmPassword){
//                 errors.ConfirmPassword='Invalid Pasaword';
//         }
            
// return errors
// }
// export function Form_Excersice_Validation(){



// const formik=useFormik({
//     initialValues:{
//         UserName:'',
//         Email:'',
//         Password:'',
//         DOB:'',
//         ConfirmPassword:''
//     },
//     validate:Validate_User,
//     onSubmit:(data)=>{
//         console.log(data);
//     }
// })
//         return (
//         <div className="container-fluid d-flex justify-content-center mt-4 border border-2 w-25 p-3">
//             <form onSubmit={formik.handleSubmit}>
//                 <h3>Register</h3>
//                 <dl>
//                     <dt>User Name</dt>
//                     <dd><input type="text" name="UserName" onChange={formik.handleChange} /></dd>
//                     <dd className="text-danger">{formik.errors.UserName}</dd>
//                     <dt>Email</dt>
//                     <dd><input type="text" name="Email" onChange={formik.handleChange}/></dd>
//                     <dd className="text-danger">{formik.errors.Email}</dd>
//                     <dt>Date of Birth</dt>
//                     <dd><input type="date" name="DOB" onChange={formik.handleChange} /></dd>
//                     <dd className="text-danger">{formik.errors.DOB}</dd>
//                     <dt>Password</dt>
//                     <dd><input type="password" name="Password" onChange={formik.handleChange}/></dd>
//                     <dd className="text-danger">{formik.errors.Password}</dd>
//                     <dt>Confirm Password</dt>
//                     <dd><input type="password" name="ConfirmPassword" onChange={formik.handleChange} /></dd>
//                     <dd className="text-danger">{formik.errors.ConfirmPassword}</dd>
//                 </dl>
//                 <button className="btn btn-primary w-100" type="submit">Submit</button>
//             </form>

//         </div>
//     )

// }




export function Form_Excersice_Validation(){

    const formik=useFormik({
        initialValues:{
            UserName:'',
            Email:'',
            Password:'',
            ConfirmPassword:'',
            DOB:''
        },
        validationSchema:yup.object({
            UserName:
            yup.string()
            .required('User Name Required')
            .min(4,'Name to sort'),
           
            Email:
            yup.string()
            .email('Invalid Email')
            .required('Email Required'),
            
            DOB:
            yup.date()
            .required('DOB Required')
            .test('Age Check','Age Must be 18+',
                function(value){
                if(! value) return false;
                const today = new Date();
                const birthDate = new Date(value);
                let age = today.getFullYear() - birthDate.getFullYear();
                const monthDiff = today.getMonth() - birthDate.getMonth();
                if(monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())){
                age--;
                }
            return age >= 18;
            }),

            Password:
            yup.string()
            .required('Password Requireed')
            .matches(/^\d{10}$/,'Passowrd must be 10 digits'),
            
            ConfirmPassword:
            yup.string()
            .oneOf([yup.ref('Password')],'Password Match')
            .required('Password not match')
        }),
        onSubmit:(data)=>{
            console.log(data);
        }
    })

    return(
        <div className="container-fluid d-flex justify-content-center mt-4 border border-2 w-25 p-3">
           <form onSubmit={formik.handleSubmit}>
                 <h3>Register</h3>
                 <dl>
                    <dt>User Name</dt>
                   <dd><input type="text" name="UserName" onChange={formik.handleChange} /></dd>                   
                   <dd className="text-danger">{formik.errors.UserName}</dd>
                     <dt>Email</dt>
                     <dd><input type="text" name="Email" onChange={formik.handleChange} /></dd>
                     <dd className="text-danger" >{formik.errors.Email}</dd>
                     <dt>Date of Birth</dt>
                     <dd><input type="date" name="DOB" onChange={formik.handleChange} /></dd>
                     <dd className="text-danger">{formik.errors.DOB}</dd>
                     <dt>Password</dt>
                     <dd><input type="password" name="Password" onChange={formik.handleChange} /></dd>
                   <dd className="text-danger">{formik.errors.Password}</dd>
                    <dt>Confirm Password</dt>
                     <dd><input type="password" name="ConfirmPassword" onChange={formik.handleChange} /></dd>
                     <dd className="text-danger">{formik.errors.ConfirmPassword}</dd>
                 </dl>
                 <button disabled={(formik.isValid)?false:true} className="btn btn-primary w-50 my-2" type="submit">Submit</button>
                 <button className= {`btn btn-primary w-50 ${(formik.dirty?'d-inline':'d-none')}`}>Save</button>
             </form>

        </div>
    )
}
