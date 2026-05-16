export function Form_Demo_FormData(){

    function handleSubmit(e){
        e.preventDefault();
        let data=new FormData(e.target);
        console.log({UserName:data.get('user'),MobileNo:data.get('mobile')});

    }

    return(
        <div className="container fluid d-flex justify-content-center mt-4">
            <div className="border border-3 rounded rounded-3 p-4 bg-primary text-white">
                <form onSubmit={handleSubmit}>
                    <h1>Regiser User Using_FormData</h1>
                    <dl>
                        <dt>User Name</dt>
                        <dd><input type="text" name="user" /></dd>
                        <dt>Mobile</dt>
                        <dd><input type="text" name="mobile" /></dd>
                    </dl>
                    <button type="submit">Submit</button>
                </form>
            </div>

        </div>
    )
}