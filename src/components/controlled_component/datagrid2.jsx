export function DataGrid2(props){

    return(
        <div className="container-fluid">
            <table className={`table table-hover caption-top ${props.theam}`}>
                <caption className="fs-2 fw-bold">{props.caption}</caption>
                <thead>
                    <tr>
                        {
                            props.feild.map(feild=><th  key={feild}>{feild}<button className="btn bi bi-sort-alpha-down"></button></th>)
                        }
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    
                        {
                            props.record.map(record=>
                            <tr key={record}>
                                {
                                    Object.keys(record).map(key=><td key={key}>{record[key]}</td>)
                                }

                                <td>
                                    <button className="btn btn-warning bi bi-pen-fill"></button>
                                     <button className="btn btn-danger ms-2 bi bi-trash-fill"></button>
                                </td>
                            </tr>

                            
                            )
                            
                        }
                        
                    
                </tbody>
                <tfoot>
                    <tr>
                        <td>
                            <ul className="pagination">
                                <li className="page-item"><a className="page-link">&laquo;</a></li>
                                 <li className="page-item"><a className="page-link">1</a></li>
                                  <li className="page-item"><a className="page-link">2</a></li>
                                   <li className="page-item"><a className="page-link">3</a></li>
                                  <li className="page-item"><a className="page-link">&raquo;</a></li>
                            </ul>
                        </td>
                    </tr>
                </tfoot>

            </table>

        </div>
    )
}