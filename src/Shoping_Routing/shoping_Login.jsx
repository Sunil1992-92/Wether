import { useFormik } from "formik";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";

export function ShopingLogin(){

    let navigate=useNavigate();

    const [cookies, setCookies, removeCookies] = useCookies(['username']);

    const formik= useFormik({
        initialValues:{
            UserName:'',
            Password:'',
        },
        onSubmit:(user=>{
            if(user.Password==="admin"){
                setCookies('username',user.UserName)
                navigate('/home');
            }else{
                alert("Invalid Password - Try Again")
            }
        })
    })

    return(
        <div className="container-fluid">
            <form onSubmit={formik.handleSubmit}>
                <dl>
                    <dt>User Name</dt>
                    <dd><input type="text" name="UserName" onChange={formik.handleChange} /></dd>
                    <dt>Password</dt>
                    <dd><input type="password" name="Password" onChange={formik.handleChange} /></dd>
                </dl>
                <button type="submit">Login</button>
            </form>

        </div>
    )
}