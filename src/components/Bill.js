import './Bill.css';

function Bill(props) {
    //change these to return full objects
    function showPrice(value) {
        return value? "£"+value.toFixed(2) : "-";
    }

    function occurenceColor(value) {
        return value? "hsl(279, 57%, 37%)" : "hsl(198, 44%, 33%)"
    }

    function occurenceBackgroundColor(value) {
        return value? "hsl(279, 57%, 88%)" : "hsl(198, 44%, 88%)"
    }

    function monthlyItalic(value) {
        return value? "italic" : "none"
    }

    function monthlyColor(value) {
        return value? "hsl(279, 57%, 37%)" : "hsl(240, 29%, 20%)"
    }

    function statusColor(value) {
        return value==="Active"? "hsl(120, 40%, 35%)" : "hsl(0, 100%, 50%)";
    }

    function statusBackgroundColor(value) {
        return value==="Active"? "hsl(120, 40%, 90%)" : "hsl(0, 100%, 90%)";
    }

    return (
        <div className='bill-info'>
            <div><p style={{fontWeight : "500"}}>{props.title}</p></div>
            <div><p>{props.payee}</p></div>
            <div><p style={{backgroundColor : occurenceBackgroundColor(props.yearlyPrice), color : occurenceColor(props.yearlyPrice)}}>{props.occurence}</p></div>
            <div><p style={{fontStyle : monthlyItalic(props.yearlyPrice), color : monthlyColor(props.yearlyPrice)}}>{showPrice(props.monthlyPrice)}</p></div>
            <div><p>{showPrice(props.yearlyPrice)}</p></div>
            <div><p>{props.numOfPayers}</p></div>
            <div><p>{showPrice(props.myPrice)}</p></div>
            <div><p style={{backgroundColor : statusBackgroundColor(props.status), color : statusColor(props.status)}}>{props.status}</p></div>
            <div><p>More</p></div>
        </div>
    )
}

export default Bill;