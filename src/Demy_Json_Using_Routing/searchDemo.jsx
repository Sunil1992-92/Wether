


export function SearchDemo(){

    return(
        <div>
            <form action={'/results'} className="w-25">
            <div className="input-group">
                <input type="text"  className="form-control" name="query"/>
                <button className="btn btn-warning bi bi-search"></button>
            </div>

            </form>
             
        </div>
    )
}