export function Data_Grid(props){

    return(
        <div className="container-fluid">
            <table className="table table-hover caption-top">
                <caption className="fw-bold">{props.caption}</caption>
                <thead>
                    <tr>
                        {
                            Object.keys(props.data[0]).map(key=>
                                <th key={key}>
                                    <div className="dropdown">
                                        <button className="dropdown dropdown-toggle btn" data-bs-toggle='dropdown'>
                                            {key}
                                        </button>
                                        <ul className="dropdown-menu">
                                            <li className="dropdown-item"> <span className="bi bi-funnel">Filter</span></li>
                                            <li className="dropdown-item"><span className="bi bi-sort-alpha-up">Sort Asc</span></li>
                                            <li className="dropdown-item"><span className="bi bi-sort-alpha-down">Sort Dsc</span></li>
                                        </ul>
                                    </div>

                                </th>
                            )

                        }
                        <th>
                            Actions
                        </th>

                        
                    </tr>

                 </thead>
                        
                        <tbody>
                            {
                                props.data.map(item=>
                                    <tr>
                                        
                                            {
                                                Object.values(item).map(value=><td key={value}>{value}</td>)
                                            }
                                            
                                            <td>
                                                <button className="btn btn-warning bi bi-pen-fill"></button>
                                                <button className="btn btn-danger mx-2 bi bi-trash-fill"></button>
                                            </td>
                                    </tr>

                                )
                            }
                        </tbody>

             </table>

        </div>
    )
}