
export function Login(){
    return(
        <section className="d-flex justify-content-center mt-5 ">
            <form className="border border-2 p-4 border-dark rounded rounded-2 alert alert-dismissible alert-warning">
                <h3 className="bi bi-person-circle"> User Login</h3>
                <button className="btn btn-close" data-bs-dismiss="alert"></button>
                <dl>
                    <dt>User Name</dt>
                    <dd><input type="text" className="form-control" /></dd>
                    <dt>Password</dt>
                    <dd><input type="password" className="form-control"/></dd>
                </dl>
                <button className="btn btn-warning w-100">User Login</button>
            </form>
        </section>
    )
}