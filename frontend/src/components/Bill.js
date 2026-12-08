import './Bill.css';

function Bill(props) {
    function showPrice(value) {
        return value? "£"+value : "-";
    }

    function occurrenceColor(value) {
        return value? "hsl(279, 57%, 37%)" : "hsl(198, 44%, 33%)"
    }

    function occurrenceBackgroundColor(value) {
        return value? "hsl(279, 57%, 88%)" : "hsl(198, 44%, 88%)"
    }

    function showOccurrence(value) {
        if(value === 'm') {
            return 'Monthly'
        } else {
            return 'Yearly'
        }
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
            <div><p style={{backgroundColor : occurrenceBackgroundColor(props.yearly_price), color : occurrenceColor(props.yearly_price)}}>{showOccurrence(props.occurrence)}</p></div>
            <div><p style={{fontStyle : monthlyItalic(props.yearly_price), color : monthlyColor(props.yearly_price)}}>{showPrice(props.monthly_price)}</p></div>
            <div><p>{showPrice(props.yearly_price)}</p></div>
            <div><p>{props.num_of_payers}</p></div>
            <div><p>{showPrice(props.my_price)}</p></div>
            <div><p style={{backgroundColor : statusBackgroundColor(props.status), color : statusColor(props.status)}}>{props.status}</p></div>
            <div className='more-actions'>
                <button>No</button>
                <button>Ed</button>
                <button>De</button>
            </div>
        </div>
    )
}

export default Bill;
