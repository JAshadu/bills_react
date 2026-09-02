function Bill(props) {
    return (
        <div className="bill">
            <div className="bill-info">
                <div>
                    <h3>{props.title}</h3>
                    <h4>({props.payee})</h4>
                </div>
                <div>
                    <p>£{props.monthlyPrice}</p>
                    <p>£{props.yearlyPrice}</p>
                    <p>{props.numOfPayers}</p>
                    <p>£{props.myPrice}</p>
                </div>
            </div>
            <div className="bill-type">
                <p>{props.occurence}</p>
                <p>{props.status}</p>
            </div>
      </div>
    )
}

export default Bill;