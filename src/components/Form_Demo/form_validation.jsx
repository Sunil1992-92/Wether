import { useFormik } from "formik";

export function Form_Validation(){

const formik=useFormik({
    initialValues:{
        UserName:'',
        Mobile:'',
        City:'',
        Gender:''
    },
    onSubmit:(values)=>{
        console.log(values)
    }
})

    return(
        <div className="container-fluid d-flex justify-content-center mt-5">
            <div className="border border-3 rounded rounded-3 p-5">
                <form onSubmit={formik.handleSubmit}>
                    <h1>Register User</h1>
                    <dl>
                        <dt>User Name</dt>
                        <dd><input type="text" name="UserName" onChange={formik.handleChange} /></dd>
                        <dt>Mobile No</dt>
                        <dd><input type="text" name="Mobile" onChange={formik.handleChange}/></dd>
                        <dt>City</dt>
                        <dd>
                            <select onChange={formik.handleChange} name="City">
                                <option>Select City</option>
                                <option>Delhi</option>
                                <option>Hyd</option>
                                <option>Lucknow</option>
                            </select>
                        </dd>
                        <dt>Gendar</dt>
                        <dd>
                            <input onChange={formik.handleChange} type="radio" name="Gender" value="Male" /><label> Male</label>
                            <input onChange={formik.handleChange} type="radio" name="Gender" value="Female" /><label> Female</label>

                        </dd>
                    </dl>
                    <button type="submit">Register</button>

                </form>
            </div>

        </div>

    )
}